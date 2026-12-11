
import {
    BridgeRequestArgs,
    ISentRequestInfo,
    WalletConnectBridgeLostError,
    announceWalletConnectLeadershipReleased,
    deserializeBridgeError,
    forwardWalletConnectRequest,
    isWalletConnectBridgeSupported,
    onWalletConnectLeadershipReleased,
    pingWalletConnectBridgeHost,
    startWalletConnectBridgeHost,
    stopWalletConnectBridgeHost
} from '@helpers/walletconnect-bridge'
import { env } from '@lib/env'

/**
 * Another tab owns the client, so this one cannot pair.
 *
 * A class rather than a bare Error because the callers have to tell it apart: it is the
 * expected answer to "can I connect here", not a fault, and reporting it as one put a red
 * runtime error in front of the reader for something the app had already handled.
 */
export class WalletConnectBusyError extends Error {
    constructor(message = 'WalletConnect is in use in another tab of this site.') {
        super(message)
        this.name = 'WalletConnectBusyError'
    }
}

// Module-level singleton — never null this out after first init (Rule 1)
let wcProvider: any = null
let _initPromise: Promise<any> | null = null

// One tab owns the WalletConnect client (Web Lock); other tabs forward requests to it.
const LEADER_LOCK_NAME = 'secondary-nft:walletconnect-provider'

// null = not asked yet, true = this tab owns the client, false = another tab does
let _isLeader: boolean | null = null
let _leaderClaim: Promise<boolean> | null = null

// Ends the lock callback, and with it the lock. Set only while this tab is the owner.
let _endLeaderLock: (() => void) | null = null

/** True when this tab holds the owner lock. Cached; a lost claim is retried after the tab
 *  becomes visible again. Without Web Locks every tab is an owner. */
export const claimWalletConnectLeadership = (): Promise<boolean> => {
    if (_isLeader !== null) return Promise.resolve(_isLeader)
    if (_leaderClaim) return _leaderClaim

    const locks = typeof navigator !== 'undefined' ? (navigator as any).locks : undefined
    if (!locks?.request) {
        _isLeader = true
        return Promise.resolve(true)
    }

    _leaderClaim = new Promise<boolean>(resolve => {
        locks
            .request(LEADER_LOCK_NAME, { ifAvailable: true }, (lock: unknown) => {
                if (!lock) {
                    _isLeader = false
                    resolve(false)
                    return
                }
                _isLeader = true
                resolve(true)
                // Settled by releaseWalletConnectLeadership when the provider is torn down.
                // Left unsettled otherwise, and the browser releases it when the page unloads.
                return new Promise<void>(done => {
                    _endLeaderLock = done
                })
            })
            .catch(() => {
                _isLeader = true
                resolve(true)
            })
    }).finally(() => {
        _leaderClaim = null
    })
    return _leaderClaim
}

/** Forget a lost claim so the next call asks the lock again. */
const resetWalletConnectLeadershipGuess = () => {
    if (_isLeader === false) _isLeader = null
}

/**
 * Hand the lock back.
 *
 * Ownership used to last as long as the page, so closing the connect modal freed the session
 * but not the claim: a second tab was told WalletConnect was in use until the first one was
 * closed. Tearing the provider down gives the lock up as well, and the announcement is what
 * stops the other tabs believing the stale answer they have already cached.
 */
const releaseWalletConnectLeadership = () => {
    const end = _endLeaderLock
    _endLeaderLock = null
    if (!end) return

    _isLeader = null
    end()
    announceWalletConnectLeadershipReleased()
}

if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') resetWalletConnectLeadershipGuess()
    })
    // A tab that is already on screen never gets that event, so the owner says so directly.
    onWalletConnectLeadershipReleased(resetWalletConnectLeadershipGuess)
}

/** Throws unless this tab owns WalletConnect. */
const requireWalletConnectLeadership = async () => {
    if (!(await claimWalletConnectLeadership())) {
        throw new WalletConnectBusyError()
    }
}

export const getWalletConnectProvider = async () => {
    if (wcProvider) return wcProvider
    await requireWalletConnectLeadership()
    if (!_initPromise) {
        _initPromise = (async () => {
            try {
                const { EthereumProvider } = await import('@walletconnect/ethereum-provider')
                const chainId = Number(env.CHAIN_ID)

                const provider = await EthereumProvider.init({
                    projectId: env.WALLETCONNECT_PROJECT_ID!,
                    // A chain listed in `chains` becomes a REQUIRED namespace, and CAIP-25
                    // obliges a wallet that cannot serve it to reject the whole session.
                    // A less common chain is not one most wallets ship with, so requiring it turns
                    // every such wallet away at the door. Asking for it optionally lets the
                    // wallet pair first and leaves the network switch as a request the user
                    // can approve.
                    chains: [],
                    optionalChains: [chainId],
                    rpcMap: { [chainId]: env.RPC_URL! },
                    // AppKit draws the QR and cancels the pairing when its modal is closed.
                    // Its square stayed empty only while an abandoned client was sweeping
                    // this one's subscriptions away -- see _shutdownClient.
                    showQrModal: true
                    // `methods` and `events` describe the required namespace only, so with
                    // nothing required they would be dropped. Leaving them out hands the
                    // optional namespace the provider's own full set, which carries the
                    // three calls this app makes -- eth_sendTransaction, personal_sign,
                    // eth_signTypedData_v4 -- plus wallet_switchEthereumChain and
                    // wallet_addEthereumChain, the pair needed to move a freshly paired
                    // wallet onto the configured chain.
                })

                // Rule 10: Drop restored sessions with no eip155 methods
                if (provider.session) {
                    const methods = provider.session.namespaces?.eip155?.methods
                    if (!methods || !Array.isArray(methods) || methods.length === 0) {
                        await _purgeLocalState(provider)
                    }
                }

                wcProvider = provider
                // From here on this tab answers requests forwarded by the other tabs.
                startWalletConnectBridgeHost((args, notifySent) => {
                    if (args.method === HISTORY_LOOKUP_METHOD) {
                        const [topic, id, deadline] = args.params as [string, number, number]
                        return awaitHistoryResponse(provider, topic, id, deadline)
                    }
                    return requestReportingSent(provider, args, notifySent)
                })

                const { OptionsController } = await import('@reown/appkit-controllers')
                OptionsController.setAllWallets('HIDE')

                return provider
            } catch (e) {
                _initPromise = null
                throw e
            }
        })()
    }
    return _initPromise
}

// Use when you need the provider only if already initialized (no init side-effects)
export const getExistingWalletConnectProvider = () => wcProvider

/** Run a wallet request from any tab: owner uses its client, others forward to the owner,
 *  and if no owner answers this tab tries to take the lock itself. */
export const walletConnectRequest = async (args: BridgeRequestArgs): Promise<unknown> => {
    if (await claimWalletConnectLeadership()) {
        const provider = await getWalletConnectProvider()
        return provider.request(args)
    }

    if (isWalletConnectBridgeSupported() && (await pingWalletConnectBridgeHost())) {
        let sent: (ISentRequestInfo & { sentAt: number }) | null = null
        try {
            return await forwardWalletConnectRequest(args, {
                onSent: (info) => {
                    sent = { ...info, sentAt: Date.now() }
                }
            })
        } catch (error) {
            // Owner closed mid-request. If it was already published, recover the answer from history.
            if (error instanceof WalletConnectBridgeLostError && sent) return recoverForwardedRequest(sent)
            throw error
        }
    }

    // No owner answered: try to take over.
    resetWalletConnectLeadershipGuess()
    if (await claimWalletConnectLeadership()) {
        const provider = await getWalletConnectProvider()
        return provider.request(args)
    }
    throw new WalletConnectBusyError()
}

// Recovery when the owner tab closes mid-request: the answer still lands in the persisted
// `core.history` record of the next client.

/** Pseudo method handled by the bridge host: read a request's answer from history. */
const HISTORY_LOOKUP_METHOD = '__wc_history_lookup'
// Relay request TTL plus slack for the new client to connect and fetch.
const REQUEST_TTL_MS = 5 * 60 * 1000
const RECOVERY_GRACE_MS = 30 * 1000

/** Run `provider.request` and report its relay identity from `session_request_sent`,
 *  matched by method and params. */
const requestReportingSent = async (
    provider: any,
    args: BridgeRequestArgs,
    notifySent: (info: ISentRequestInfo) => void
): Promise<unknown> => {
    const client = provider.signer?.client
    const paramsKey = JSON.stringify(args.params)
    let reported = false
    const onSent = (event: any) => {
        if (reported) return
        if (event?.request?.method !== args.method) return
        if (JSON.stringify(event?.request?.params) !== paramsKey) return
        reported = true
        notifySent({ topic: event.topic, id: event.id })
    }
    client?.on?.('session_request_sent', onSent)
    try {
        return await provider.request(args)
    } finally {
        client?.removeListener?.('session_request_sent', onSent)
    }
}

/** Resolve with the history record's answer for `topic`/`id`, or reject at `deadline`. */
const awaitHistoryResponse = (provider: any, topic: string, id: number, deadline: number): Promise<unknown> => {
    const history = provider?.signer?.client?.core?.history
    if (!history) return Promise.reject(new Error('WalletConnect history unavailable'))

    return new Promise<unknown>((resolve, reject) => {
        let poll: ReturnType<typeof setInterval> | undefined
        let settled = false
        const cleanup = () => {
            settled = true
            if (poll) clearInterval(poll)
            history.off?.('history_updated', check)
        }
        const check = async () => {
            if (settled) return
            let response: any
            try {
                const record = await history.get(topic, id)
                response = record?.response
            } catch {
                response = undefined
            }
            if (settled) return
            if (response) {
                cleanup()
                if (response.error) reject(deserializeBridgeError(response.error))
                else resolve(response.result)
                return
            }
            if (Date.now() > deadline) {
                cleanup()
                reject(new Error('Request expired. Please try again.'))
            }
        }
        history.on?.('history_updated', check)
        poll = setInterval(check, 1000)
        void check()
    })
}

const recoverForwardedRequest = async (sent: ISentRequestInfo & { sentAt: number }): Promise<unknown> => {
    const deadline = sent.sentAt + REQUEST_TTL_MS + RECOVERY_GRACE_MS

    // Preferred: take the lock; initialising the client restores history and fetches the mailbox.
    resetWalletConnectLeadershipGuess()
    if (await claimWalletConnectLeadership()) {
        const provider = await getWalletConnectProvider()
        return awaitHistoryResponse(provider, sent.topic, sent.id, deadline)
    }

    // Another tab got the lock first: ask it to read the record.
    if (await pingWalletConnectBridgeHost()) {
        return forwardWalletConnectRequest({ method: HISTORY_LOOKUP_METHOD, params: [sent.topic, sent.id, deadline] })
    }
    throw new WalletConnectBridgeLostError()
}

/** Session accounts from any tab. Empty when there is no session. */
export const walletConnectAccounts = async (): Promise<string[]> => {
    if (await claimWalletConnectLeadership()) {
        const provider = await getWalletConnectProvider()
        return Array.isArray(provider.accounts) ? provider.accounts : []
    }
    const accounts = await walletConnectRequest({ method: 'eth_accounts', params: [] })
    return Array.isArray(accounts) ? accounts.filter((a): a is string => typeof a === 'string') : []
}

/** Minimal EIP-1193 object for ethers' Web3Provider routed through walletConnectRequest.
 *  Events are not bridged. */
export const getWalletConnectEip1193 = () => ({
    request: walletConnectRequest,
    on: () => {},
    removeListener: () => {}
})

export const resetWalletConnectState = async () => {
    const provider = wcProvider
    if (!provider) return
    await _purgeLocalState(provider)
}

export const destroyWalletConnectProvider = async () => {
    const provider = wcProvider
    wcProvider = null
    _initPromise = null
    stopWalletConnectBridgeHost()
    if (!provider) {
        releaseWalletConnectLeadership()
        return
    }
    await _purgeLocalState(provider)
    await _shutdownClient(provider)
    // Last, so no other tab starts a client while this one is still tearing its own down.
    releaseWalletConnectLeadership()
}

/**
 * Take a discarded provider out of service instead of just letting go of it.
 *
 * Dropping the reference stops nothing -- socket, heartbeat and engine keep running -- so the
 * next login runs beside a second client sharing the same stored subscriptions. On every
 * pulse sign-client unsubscribes any topic it cannot match to a session of its own, and the
 * abandoned client cuts the live one's session topic away: the wallet answers, and nothing is
 * listening. That is the login that hangs on `personal_sign`.
 */
const _shutdownClient = async (provider: any) => {
    const client = provider?.signer?.client
    const core = client?.core
    if (!core) return

    try {
        // The pulse first: it drives both the orphan sweep and the expirer.
        core.heartbeat?.stop?.()
    } catch {}

    await _withRelayDeadline(core.relayer?.transportClose?.() ?? Promise.resolve())

    // Anything still listening can still act.
    const emitters = [
        provider.events,
        provider.signer?.events,
        client.events,
        core.heartbeat?.events,
        core.relayer?.events,
        core.relayer?.subscriber?.events,
        core.expirer?.events,
        core.pairing?.events
    ]
    for (const emitter of emitters) {
        try {
            emitter?.removeAllListeners?.()
        } catch {}
    }
}

/**
 * How long any one relay housekeeping call is waited on. Each ends in a request over the
 * socket, so an unreachable relay would otherwise hold a login open indefinitely; past the
 * deadline the call is left running and the caller moves on.
 */
const RELAY_STEP_TIMEOUT_MS = 2000

const _withRelayDeadline = (work: Promise<unknown>): Promise<unknown> =>
    Promise.race([work.catch(() => {}), new Promise<void>(resolve => setTimeout(resolve, RELAY_STEP_TIMEOUT_MS))])

/**
 * Stop the relay listening on a topic without letting it hold the purge up. The subscriber
 * drops its own record before sending the unsubscribe, so the topic is gone locally even if
 * the deadline passes with the request in flight.
 */
const _unsubscribeTopic = (client: any, topic: string) => _withRelayDeadline(client.core.relayer.unsubscribe(topic))

/** Both halves of a disconnect use it: EIP-1193's own code for a user-ended session. */
const USER_DISCONNECTED = { code: 6000, message: 'User disconnected' }

// Tear a session down on both sides: tell the wallet, then make sure nothing is left here
// either. Every step is bounded by RELAY_STEP_TIMEOUT_MS, so an unreachable relay costs a
// couple of seconds rather than hanging the disconnect.
const _purgeLocalState = async (provider: any) => {
    try {
        const client = provider.signer?.client

        const sessions: any[] = client?.session?.getAll?.() ?? []
        await Promise.all(
            sessions.map(async (s: any) => {
                // Without `wc_sessionDelete` the wallet keeps listing this app under its
                // connected sites until the session expires a week later. The two steps below
                // finish the job when the relay could not be reached in time.
                await _withRelayDeadline(client.disconnect({ topic: s.topic, reason: USER_DISCONNECTED }))
                // Deleting from the store alone leaves the relay delivering messages for a
                // session nothing holds -- that is "No matching key. session topic doesn't exist".
                await _unsubscribeTopic(client, s.topic)
                await _withRelayDeadline(client.session.delete(s.topic, USER_DISCONNECTED))
            })
        )

        try {
            if (provider.signer) provider.signer.session = undefined
        } catch {}

        // `core.pairing` has neither `getAll` nor `delete`: it enumerates with `getPairings()`
        // and removes with `deletePairing()`. Optional chaining hid that, so the old call read
        // `undefined`, the list was always empty, and pairings piled up in IndexedDB with the
        // relay still subscribed to each. `disconnect` tells the peer; `deletePairing` is the
        // local half, taking store entry, symKey and expirer record.
        const pairings: any[] = client?.core?.pairing?.getPairings?.() ?? []
        await Promise.all(
            pairings.map(async (p: any) => {
                await _withRelayDeadline(client.core.pairing.disconnect({ topic: p.topic }))
                await _unsubscribeTopic(client, p.topic)
                await _withRelayDeadline(client.core.pairing.deletePairing(p.topic))
            })
        )
    } catch {}
}

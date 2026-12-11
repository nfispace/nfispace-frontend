
// Cross-tab request bridge: non-owner tabs forward JSON-RPC requests to the tab that owns
// the WalletConnect client over a BroadcastChannel.

const CHANNEL_NAME = 'secondary-nft:walletconnect-bridge'

// Owner must answer a ping within this or it is treated as gone.
const PING_TIMEOUT_MS = 1000
// Ping interval while a forwarded request is pending, and misses before giving up.
const HEARTBEAT_MS = 5000
const MAX_MISSED_HEARTBEATS = 2
// Backstop past the relay's 5 minute request TTL.
const FORWARD_TIMEOUT_MS = 6 * 60 * 1000

const WALLETCONNECT_BRIDGE_LOST_MESSAGE = 'The tab that owns WalletConnect closed before the wallet answered.'

export class WalletConnectBridgeLostError extends Error {
    constructor(message: string = WALLETCONNECT_BRIDGE_LOST_MESSAGE) {
        super(message)
        this.name = 'WalletConnectBridgeLostError'
    }
}

interface ISerializedError {
    message: string
    code?: number | string
    data?: unknown
}

/** Relay identity of a published request, enough to find it in `core.history`. */
export interface ISentRequestInfo {
    topic: string
    id: number
}

export type BridgeRequestArgs = { method: string; params: unknown[] }

type BridgeHostHandler = (args: BridgeRequestArgs, notifySent: (info: ISentRequestInfo) => void) => Promise<unknown>

type BridgeMessage =
    | { type: 'ping'; nonce: string }
    | { type: 'pong'; nonce: string }
    | { type: 'request'; requestId: string; method: string; params: unknown[] }
    | { type: 'sent'; requestId: string; topic: string; id: number }
    | { type: 'response'; requestId: string; result?: unknown; error?: ISerializedError }
    | { type: 'leadership-released' }

export const isWalletConnectBridgeSupported = (): boolean =>
    typeof window !== 'undefined' && typeof (window as any).BroadcastChannel === 'function'

let _channel: BroadcastChannel | null = null
const _getChannel = (): BroadcastChannel => {
    if (!_channel) _channel = new BroadcastChannel(CHANNEL_NAME)
    return _channel
}

const _nonce = (): string =>
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`

const serializeBridgeError = (error: unknown): ISerializedError => {
    const { message, code, data } = (error ?? {}) as { message?: unknown; code?: unknown; data?: unknown }
    return {
        message: typeof message === 'string' ? message : String(error),
        code: typeof code === 'number' || typeof code === 'string' ? code : undefined,
        data
    }
}

export const deserializeBridgeError = (error: ISerializedError): Error => {
    const restored = new Error(error.message) as Error & { code?: number | string; data?: unknown }
    if (error.code !== undefined) restored.code = error.code
    if (error.data !== undefined) restored.data = error.data
    return restored
}

// ---------- owner side ----------

let _hostStop: (() => void) | null = null

/** Owner side: answer forwarded requests with `handler`. Calling again replaces the handler. */
export const startWalletConnectBridgeHost = (handler: BridgeHostHandler) => {
    if (!isWalletConnectBridgeSupported()) return
    stopWalletConnectBridgeHost()

    const channel = _getChannel()
    const onMessage = (event: MessageEvent<BridgeMessage>) => {
        const message = event.data
        if (!message || typeof message !== 'object') return

        if (message.type === 'ping') {
            channel.postMessage({ type: 'pong', nonce: message.nonce } satisfies BridgeMessage)
            return
        }
        if (message.type !== 'request') return

        const notifySent = (info: ISentRequestInfo) => {
            channel.postMessage({
                type: 'sent',
                requestId: message.requestId,
                topic: info.topic,
                id: info.id
            } satisfies BridgeMessage)
        }

        handler({ method: message.method, params: message.params }, notifySent)
            .then((result) => {
                channel.postMessage({ type: 'response', requestId: message.requestId, result } satisfies BridgeMessage)
            })
            .catch((error: unknown) => {
                channel.postMessage({
                    type: 'response',
                    requestId: message.requestId,
                    error: serializeBridgeError(error)
                } satisfies BridgeMessage)
            })
    }

    channel.addEventListener('message', onMessage)
    _hostStop = () => channel.removeEventListener('message', onMessage)
}

export const stopWalletConnectBridgeHost = () => {
    _hostStop?.()
    _hostStop = null
}

// ---------- leadership hand-off ----------

/** Owner side: say the lock is free, so a waiting tab stops believing it is taken. */
export const announceWalletConnectLeadershipReleased = () => {
    if (!isWalletConnectBridgeSupported()) return
    _getChannel().postMessage({ type: 'leadership-released' } satisfies BridgeMessage)
}

/** Non-owner side: run `onReleased` when the owner gives the lock back. Returns an unsubscribe. */
export const onWalletConnectLeadershipReleased = (onReleased: () => void): (() => void) => {
    if (!isWalletConnectBridgeSupported()) return () => {}
    const channel = _getChannel()
    const onMessage = (event: MessageEvent<BridgeMessage>) => {
        if (event.data?.type === 'leadership-released') onReleased()
    }
    channel.addEventListener('message', onMessage)
    return () => channel.removeEventListener('message', onMessage)
}

// ---------- non-owner side ----------

/** True when an owner tab answers within PING_TIMEOUT_MS. */
export const pingWalletConnectBridgeHost = (timeoutMs: number = PING_TIMEOUT_MS): Promise<boolean> => {
    if (!isWalletConnectBridgeSupported()) return Promise.resolve(false)
    const channel = _getChannel()
    const nonce = _nonce()

    return new Promise<boolean>((resolve) => {
        const finish = (alive: boolean) => {
            clearTimeout(timer)
            channel.removeEventListener('message', onMessage)
            resolve(alive)
        }
        const onMessage = (event: MessageEvent<BridgeMessage>) => {
            if (event.data?.type === 'pong' && event.data.nonce === nonce) finish(true)
        }
        const timer = setTimeout(() => finish(false), timeoutMs)
        channel.addEventListener('message', onMessage)
        channel.postMessage({ type: 'ping', nonce } satisfies BridgeMessage)
    })
}

/** Run a request on the owner's client. `onSent` gets the relay identity once published.
 *  Rejects with the wallet's error (code kept) or WalletConnectBridgeLostError if the owner vanishes. */
export const forwardWalletConnectRequest = (
    args: BridgeRequestArgs,
    options: { onSent?: (info: ISentRequestInfo) => void } = {}
): Promise<unknown> => {
    if (!isWalletConnectBridgeSupported()) {
        return Promise.reject(new WalletConnectBridgeLostError('This browser cannot share WalletConnect between tabs.'))
    }
    const channel = _getChannel()
    const requestId = _nonce()

    return new Promise<unknown>((resolve, reject) => {
        let missed = 0
        let awaitingPong: string | null = null

        const cleanup = () => {
            clearTimeout(deadline)
            clearInterval(heartbeat)
            channel.removeEventListener('message', onMessage)
        }
        const onMessage = (event: MessageEvent<BridgeMessage>) => {
            const message = event.data
            if (!message || typeof message !== 'object') return
            if (message.type === 'pong' && message.nonce === awaitingPong) {
                awaitingPong = null
                missed = 0
                return
            }
            if (message.type === 'sent' && message.requestId === requestId) {
                options.onSent?.({ topic: message.topic, id: message.id })
                return
            }
            if (message.type !== 'response' || message.requestId !== requestId) return
            cleanup()
            if (message.error) reject(deserializeBridgeError(message.error))
            else resolve(message.result)
        }

        const deadline = setTimeout(() => {
            cleanup()
            reject(new Error('Request expired. Please try again.'))
        }, FORWARD_TIMEOUT_MS)

        const heartbeat = setInterval(() => {
            if (awaitingPong !== null) {
                missed += 1
                if (missed >= MAX_MISSED_HEARTBEATS) {
                    cleanup()
                    reject(new WalletConnectBridgeLostError())
                    return
                }
            }
            awaitingPong = _nonce()
            channel.postMessage({ type: 'ping', nonce: awaitingPong } satisfies BridgeMessage)
        }, HEARTBEAT_MS)

        channel.addEventListener('message', onMessage)
        channel.postMessage({ type: 'request', requestId, method: args.method, params: args.params } satisfies BridgeMessage)
    })
}

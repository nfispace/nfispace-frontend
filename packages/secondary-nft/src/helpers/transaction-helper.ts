
/** How often the transaction status endpoint is polled while a tx is pending. */
const TRANSACTION_POLL_INTERVAL_MS = 3000

/** How long we keep polling a pending transaction before giving up on it. */
const TRANSACTION_POLL_TIMEOUT_MS = 180000

/**
 * How long a wallet call is given before we stop waiting on it.
 *
 * Noted : this is not just "time to tap Confirm". Almost every contract hook awaits
 * `tx.wait()`, so the budget covers the reader reading the prompt AND the transaction
 * being mined. At the old 120s a buyer who spent 90s reviewing a WalletConnect prompt on
 * their phone was told the order had failed while it was mining.
 */
const WALLET_REQUEST_TIMEOUT_MS = 300000

/**
 * The shorter budget for a request that only asks for a signature.
 *
 * Nothing is submitted and nothing is mined, so there is no block time to allow for --
 * only the reader answering the prompt.
 */
const WALLET_SIGNATURE_TIMEOUT_MS = 120000

/** Consecutive status-endpoint failures tolerated before the wait is aborted. */
const MAX_CONSECUTIVE_ERRORS = 5

interface ITransactionStatusResult {
    status?: string
    tx_hash?: string
}

interface IWaitForTransactionOptions<T> {
    txHash: string
    /** Usually the `trigger` of useGetTransaction. Expected to throw on a failed read. */
    fetchStatus: (payload: { tx_hash: string }) => Promise<T>
    intervalMs?: number
    timeoutMs?: number
}

/**
 * The wallet never answered a request it had accepted. The transaction may well
 * be on chain -- callers should tell the user to check again later rather than
 * report it as a failure.
 */
class WalletTimeoutError extends Error {
    constructor(message = 'wallet request timeout') {
        super(message)
        this.name = 'WalletTimeoutError'
    }
}

/** The transaction was still pending when the poll deadline passed. */
class TransactionTimeoutError extends Error {
    txHash: string

    constructor(txHash: string) {
        super(`transaction ${txHash} is still pending`)
        this.name = 'TransactionTimeoutError'
        this.txHash = txHash
    }
}

/**
 * True for the two timeouts above: the request left our hands but we never got
 * a verdict, so the honest message is "check again later", not "it failed".
 */
export const isTransactionPendingError = (error: unknown) => {
    return error instanceof WalletTimeoutError || error instanceof TransactionTimeoutError
}

const sleep = (duration: number) => {
    return new Promise<void>((resolve) => setTimeout(resolve, duration))
}

/**
 * Reject once `timeoutMs` has passed even if `request` never settles. A wallet
 * that goes away mid-request -- a WalletConnect relay that drops the response,
 * an extension window the user closed -- otherwise leaves the caller awaiting
 * forever, which is what strands a loading modal on screen with no way out.
 */
export const withTimeout = <T>(request: Promise<T>, timeoutMs = WALLET_REQUEST_TIMEOUT_MS): Promise<T> => {
    let timeoutId: NodeJS.Timeout

    const timeout = new Promise<never>((_, reject) => {
        timeoutId = setTimeout(() => reject(new WalletTimeoutError()), timeoutMs)
    })

    return Promise.race([request, timeout]).finally(() => clearTimeout(timeoutId))
}

/**
 * Await a request that only asks the wallet for a signature.
 *
 * Deliberately does NOT surface as `isTransactionPendingError`: a signature that never
 * came back submitted nothing, so "your request was sent, refresh in a few minutes to see
 * the result" would send the reader off to wait for a result that is never coming. The
 * timeout is re-thrown as an ordinary error so callers fall back to their generic wording.
 */
export const withSignatureTimeout = async <T>(request: Promise<T>): Promise<T> => {
    try {
        return await withTimeout(request, WALLET_SIGNATURE_TIMEOUT_MS)
    } catch (error) {
        if (error instanceof WalletTimeoutError) throw new Error('signature timeout')
        throw error
    }
}

/**
 * Poll a transaction until the chain has a verdict on it, then resolve with the
 * final response -- callers read `status` to tell success from fail.
 *
 * Unlike a bare setInterval this never outlives its own deadline, never lets a
 * second request start before the previous one answered, and surfaces a broken
 * status endpoint instead of spinning on it forever.
 *
 * @throws TransactionTimeoutError when the tx is still pending at the deadline.
 * @throws the status-endpoint error after MAX_CONSECUTIVE_ERRORS failed reads.
 */
export const waitForTransaction = async <T extends ITransactionStatusResult>({
    txHash,
    fetchStatus,
    intervalMs = TRANSACTION_POLL_INTERVAL_MS,
    timeoutMs = TRANSACTION_POLL_TIMEOUT_MS
}: IWaitForTransactionOptions<T>): Promise<T> => {
    const deadline = Date.now() + timeoutMs
    let consecutiveErrors = 0

    while (Date.now() < deadline) {
        try {
            const transaction = await fetchStatus({ tx_hash: txHash })

            const status = transaction?.status
            if (status === 'success' || status === 'fail') {
                return transaction
            }

            consecutiveErrors = 0
        } catch (error) {
            consecutiveErrors += 1
            if (consecutiveErrors >= MAX_CONSECUTIVE_ERRORS) {
                throw error
            }
        }

        await sleep(intervalMs)
    }

    throw new TransactionTimeoutError(txHash)
}

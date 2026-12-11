// Maximum timeout value in milliseconds (10 days)
const MAX_TIMEOUT = 864000000

export const safeSetTimeout = (callback: Function, duration: number) => {
    // Clear any existing timeouts if duration is invalid
    if (!Number.isFinite(duration) || duration <= 0) {
        return setTimeout(() => {
            clearTimeout(timeoutId)
        }, 0)
    }

    // If duration is within safe range, use normal setTimeout
    if (duration <= MAX_TIMEOUT) {
        const timeoutId: NodeJS.Timeout = setTimeout(() => {
            callback()
            clearTimeout(timeoutId)
        }, duration)
        return timeoutId
    }

    // For durations longer than MAX_TIMEOUT, use recursive approach
    const timeoutId: NodeJS.Timeout = setTimeout(() => {
        // Schedule the remaining time
        safeSetTimeout(callback, duration - MAX_TIMEOUT)
        // Clean up current timeout
        clearTimeout(timeoutId)
    }, MAX_TIMEOUT)

    return timeoutId
}

import type { SWRConfiguration } from 'swr'

import { ApiError } from '@lib/api'

/** A 4xx will not change on retry: bad params, missing auth, not found. */
const isClientError = (error: unknown) => error instanceof ApiError && error.status >= 400 && error.status < 500

/** App-wide SWR defaults, set once on <SWRConfig> in _app. */
export const swrDefaults: SWRConfiguration = {
    revalidateOnFocus: false,
    errorRetryCount: 2,
    shouldRetryOnError: (error) => !isClientError(error)
}

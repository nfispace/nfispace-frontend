import { getCookie } from 'cookies-next'

import { ModelBaseErrorData } from '@services/secondary/data-contracts'
import { API_ENDPOINT } from '@constants/api'
import { env } from '@lib/env'

/** Every backend response is wrapped as `{ ok, data }`. On failure `data` carries the error detail. */
interface IApiEnvelope<T> {
    ok?: boolean
    data?: T
    message?: string
}

export class ApiError extends Error {
    constructor(
        message: string,
        readonly status: number,
        readonly path: string,
        /** The envelope's `data` on a failed call, e.g. `error_code`. */
        readonly data?: ModelBaseErrorData
    ) {
        super(message)
        this.name = 'ApiError'
    }
}

type QueryValue = string | number | boolean | undefined | null | Array<string | number>
type Query = Record<string, QueryValue>

interface IRequestOptions {
    /** Plain object of scalars or arrays; empty values are dropped and arrays repeat the key. */
    query?: object
    body?: unknown
    headers?: Record<string, string>
    /** Send the user's access token (browser only). Defaults to true. Never sent to absolute URLs. */
    auth?: boolean
    /** Send NEXT_PUBLIC_API_KEY as x-api-key. Only the signature endpoints expect it. */
    apiKey?: boolean
    /** Unwrap the `{ ok, data }` envelope. Defaults to true; set false for endpoints that return a bare body. */
    unwrap?: boolean
    signal?: AbortSignal
}

const isAbsoluteUrl = (path: string) => /^https?:\/\//i.test(path)

const toSearchParams = (query?: object) => {
    const params = new URLSearchParams()
    Object.entries((query ?? {}) as Query).forEach(([key, value]) => {
        if (value === undefined || value === null || value === '') return
        if (Array.isArray(value)) value.forEach((v) => params.append(key, String(v)))
        else params.append(key, String(value))
    })
    const search = params.toString()
    return search ? `?${search}` : ''
}

const authHeader = (): Record<string, string> => {
    if (typeof window === 'undefined') return {}
    const token = getCookie('access_token', { domain: env.DOMAIN })
    return token ? { Authorization: `Bearer ${token}` } : {}
}

/**
 * The one way this app talks to the backend, on the server (getServerSideProps) and in the
 * browser (SWR fetchers). Unwraps the `{ ok, data }` envelope and throws ApiError on any
 * non-2xx or `ok: false`, so callers and SWR see failures as errors, not as data.
 *
 * `path` is relative to API_ENDPOINT. An absolute URL (a third-party price feed) is fetched as
 * is, without the access token or API key.
 */
async function apiRequest<T>(method: string, path: string, options: IRequestOptions = {}): Promise<T> {
    const { query, body, headers, auth = true, apiKey = false, unwrap = true, signal } = options
    const external = isAbsoluteUrl(path)
    const url = `${external ? path : `${API_ENDPOINT}${path}`}${toSearchParams(query)}`

    const response = await fetch(url, {
        method,
        signal,
        headers: {
            ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
            ...(apiKey && !external ? { 'x-api-key': env.API_KEY ?? '' } : {}),
            ...(auth && !external ? authHeader() : {}),
            ...headers
        },
        body: body === undefined ? undefined : JSON.stringify(body)
    })

    let payload: unknown
    try {
        payload = await response.json()
    } catch {
        payload = undefined
    }

    const envelope = payload as IApiEnvelope<unknown> | undefined
    if (!response.ok || envelope?.ok === false) {
        const errorData = envelope?.data as ModelBaseErrorData | undefined
        throw new ApiError(
            envelope?.message || errorData?.error_message || response.statusText || 'Request failed',
            response.status,
            path,
            errorData
        )
    }

    return (unwrap ? envelope?.data : payload) as T
}

export const api = {
    get: <T>(path: string, options?: Omit<IRequestOptions, 'body'>) => apiRequest<T>('GET', path, options),
    post: <T>(path: string, body?: unknown, options?: IRequestOptions) => apiRequest<T>('POST', path, { ...options, body }),
    put: <T>(path: string, body?: unknown, options?: IRequestOptions) => apiRequest<T>('PUT', path, { ...options, body })
}

/** For optional data on a page: a failed call yields the fallback instead of failing the page. */
export const orFallback = <T>(promise: Promise<T>, fallback: T): Promise<T> => promise.catch(() => fallback)

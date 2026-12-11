import { env } from '@lib/env'
const PUBLIC_API_ENDPOINT = env.REST_API || '/api/v1'

/**
 * Every backend call goes through this one endpoint. Defaults to a same-origin path so the
 * app works behind a reverse proxy; set NEXT_PUBLIC_REST_API to an absolute URL otherwise.
 * Server-side rendering cannot fetch a relative path, so on the server a relative endpoint
 * is prefixed with API_ORIGIN.
 */
export const API_ENDPOINT =
    typeof window === 'undefined' && PUBLIC_API_ENDPOINT.startsWith('/')
        ? `${process.env.API_ORIGIN || 'http://localhost:3000'}${PUBLIC_API_ENDPOINT}`
        : PUBLIC_API_ENDPOINT

/** Image resize/CDN path, served by the same backend. */
export const CDN_ENDPOINT = `${PUBLIC_API_ENDPOINT}/cdn`

/**
 * Host for static site assets such as the default social share images. Defaults to the site
 * itself, so put the files in `public/` or set NEXT_PUBLIC_STATIC_ASSET_URL to a separate host.
 */
const STATIC_ASSET_URL = (env.STATIC_ASSET_URL || env.SITE_URL || '').replace(/\/+$/, '')

export const DEFAULT_OG_IMAGE = `${STATIC_ASSET_URL}/nfispace-og-bg.jpeg`
export const DEFAULT_OG_IMAGE_WIDE = `${STATIC_ASSET_URL}/nfispace-og-bg-2.jpeg`

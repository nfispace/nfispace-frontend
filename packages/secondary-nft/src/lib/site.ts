import { env } from '@lib/env'
/** Public origin of the site, without a trailing slash. */
export const SITE_URL = (env.SITE_URL || '').replace(/\/+$/, '')

/** Only production is indexed; staging and dev builds tell crawlers to stay out. */
export const IS_INDEXABLE = env.APP_ENV === 'production'

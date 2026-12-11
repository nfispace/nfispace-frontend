import type { NextApiRequest, NextApiResponse } from 'next'

import { SITE_URL } from '@lib/site'

const STATIC_PATHS = ['', '/explore', '/terms', '/privacy-notice', '/cookies-policy']

/** Served at /sitemap.xml through a rewrite in next.config.js. */
export default function handler(_req: NextApiRequest, res: NextApiResponse) {
    const urls = STATIC_PATHS.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n')
    const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

    res.setHeader('Content-Type', 'application/xml')
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400')
    res.status(200).send(body)
}

import type { NextApiRequest, NextApiResponse } from 'next'

import { IS_INDEXABLE, SITE_URL } from '@lib/site'

/** Served at /robots.txt through a rewrite in next.config.js. */
export default function handler(_req: NextApiRequest, res: NextApiResponse) {
    const body = IS_INDEXABLE
        ? ['User-agent: *', 'Allow: /', '', `Sitemap: ${SITE_URL}/sitemap.xml`].join('\n')
        : ['User-agent: *', 'Disallow: /'].join('\n')

    res.setHeader('Content-Type', 'text/plain')
    res.status(200).send(body)
}

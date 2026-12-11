import type { NextApiRequest, NextApiResponse } from 'next'

/** Liveness probe. Served at /healthz through a rewrite in next.config.js. */
export default function handler(_req: NextApiRequest, res: NextApiResponse) {
    res.status(200).json({ status: 'ok' })
}

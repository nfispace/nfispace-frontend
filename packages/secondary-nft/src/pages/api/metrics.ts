import type { NextApiRequest, NextApiResponse } from 'next'

import { register } from '@lib/metrics'

/**
 * Prometheus scrape endpoint. Set METRICS_TOKEN to require `Authorization: Bearer <token>`;
 * without it the endpoint stays open, so restrict it at the ingress instead.
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const token = process.env.METRICS_TOKEN
    if (token && req.headers.authorization !== `Bearer ${token}`) {
        res.status(401).end()
        return
    }

    res.setHeader('Content-Type', register.contentType)
    res.status(200).send(await register.metrics())
}

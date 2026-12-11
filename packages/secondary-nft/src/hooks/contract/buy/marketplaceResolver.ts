import type { SignatureServiceGetSignatureResponse } from '@services/secondary/data-contracts'
import { env } from '@lib/env'

import type { IGatewayTradeItem } from './types'

const MARKETPLACE_MAP: Record<number, string | undefined> = {
    1: env.NFT_SECONDARY_MARKET_CONTRACT,
    2: env.NFT_SECONDARY_MARKET_V2_CONTRACT,
}

export function resolveMarketplace(marketVersion?: string): string {
    const version = Math.trunc(Number(marketVersion ?? '1'))
    const addr = MARKETPLACE_MAP[version]
    if (!addr) throw new Error(`Unknown marketplace version: ${marketVersion}`)
    return addr
}

export function buildTradeItems(
    items: SignatureServiceGetSignatureResponse[],
    payWithNative: boolean
): IGatewayTradeItem[] {
    return items.map((sig) => {
        const parseSignature = JSON.parse(sig.payload as string)
        return {
            marketplace: resolveMarketplace(sig.market_version),
            message: {
                ...parseSignature,
                price: (parseSignature.price).toLocaleString('fullwide', { useGrouping: false })
            },
            signature: sig.signature,
            buyAmount: '1',
            payNative: payWithNative
        }
    })
}

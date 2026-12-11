import { IBuyProps } from '@hooks/contract/buy/useBuyContract'
import { useCurrentFlow } from '@hooks/useNftFlow'
import { ListingServiceListingResponse, NftApiAPIGetOneNftResponse } from '@services/secondary/data-contracts'

/** Buy, accept-offer and cancel-listing contract calls all take this same signed message shape. */
type TradeMessage = IBuyProps['buyMessage']

export interface IFlowErrorMessage {
    title: string
    message: string
}

export type NftDetail = NftApiAPIGetOneNftResponse

export type NftFlowName = ReturnType<typeof useCurrentFlow>['currentFlow']

/** What every buy/sell/offer/transfer flow hook needs from the page. */
export interface INftFlowParams {
    nftDetail: NftDetail
    refreshData: () => Promise<void>
    currentFlow: NftFlowName
    setCurrentFlow: (flow: NftFlowName) => void
}

export const isSameAddress = (a?: string, b?: string) => a?.toLowerCase() === b?.toLowerCase()

/**
 * We can't buy our own listing, so pick the cheapest one from another wallet. Falls back to the
 * cheapest listing overall so the buy button can still render it (disabled).
 */
export const pickBuyableListing = (lists: ListingServiceListingResponse[] | undefined, walletAddress?: string) => {
    return lists?.find((listing) => !isSameAddress(listing?.from, walletAddress)) || lists?.[0]
}

/**
 * The signature API returns the signed message as JSON with a numeric price. The price is
 * re-serialised without exponent notation or grouping so it reaches the contract as a plain
 * uint256 string.
 */
export const parseTradeMessage = (payload: string): TradeMessage => {
    const signed: Partial<Record<keyof TradeMessage, string | number>> = JSON.parse(payload)
    const price = (signed?.price as number).toLocaleString('fullwide', { useGrouping: false })

    return {
        owner: `${signed?.owner}`,
        nftType: `${signed?.nftType}`,
        nftTokenAddress: `${signed?.nftTokenAddress}`,
        nftTokenId: `${signed?.nftTokenId}`,
        amount: `${signed?.amount}`,
        kap20TokenAddress: `${signed?.kap20TokenAddress}`,
        price: `${price}`,
        startTime: `${signed?.startTime}`,
        endTime: `${signed?.endTime}`
    }
}

/** Contract-side NFT type: 0 for ERC-721, 1 for ERC-1155. */
export const toContractNftType = (nftDetail: NftDetail) => (nftDetail?.detail?.token_standard === 'kap721' ? '0' : '1')

import useSWR, { type SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'

import {
    OfferApiAPIGetMyOfferResponse,
    OfferApiAPIGetMyReceiveOfferResponse,
    OfferApiAPIGetOfferResponse
} from '@services/secondary/data-contracts'
import { api } from '@lib/api'

export interface IMyOfferPayload {
    wallet_type?: string
    limit?: number
    order_by?: 'created_at'
    page?: number
    sort?: 'asc' | 'desc'
}

export type IOfferReceivedPayload = IMyOfferPayload

/** Offers the logged-in wallet made. `wallet_type` goes as a header. */
export const useMyOffers = (params: IMyOfferPayload) =>
    useSWR(['/offer/my', params] as const, ([path, { wallet_type, ...query }]) =>
        api.get<OfferApiAPIGetMyOfferResponse>(path, { query, headers: { 'wallet-type': wallet_type } })
    )

/** Offers the logged-in wallet received. `wallet_type` goes as a header. */
export const useReceivedOffers = (params: IOfferReceivedPayload) =>
    useSWR(['/offer/receive/my', params] as const, ([path, { wallet_type, ...query }]) =>
        api.get<OfferApiAPIGetMyReceiveOfferResponse>(path, { query, headers: { 'wallet-type': wallet_type } })
    )

export interface INftOfferListParams {
    contract_address?: string
    limit?: number
    nft_id?: string
    order_by?: 'created_at' | 'price' | 'quantity'
    page?: number
    sort?: 'asc' | 'desc'
}

/** A page of offers on an NFT. Pass null to wait. */
export const useNftOffers = (params: INftOfferListParams | null, config?: SWRConfiguration<OfferApiAPIGetOfferResponse>) =>
    useSWR(
        params ? (['/offer/list', params] as const) : null,
        ([path, query]) => api.get<OfferApiAPIGetOfferResponse>(path, { query, auth: false }),
        config
    )

/** The NFT's highest offer is `data?.offers?.[0]`. Pass null to wait. */
export const useNftHighestOffer = (nftId: string | null) =>
    useNftOffers(nftId ? { limit: 1, nft_id: nftId, page: 1, order_by: 'price', sort: 'desc' } : null)

interface IOfferPayload {
    wallet_type: string
    currency_id: string
    end_time: number
    /** the market contract version the client signed against */
    market_version?: string
    nft_id: string
    price: number
    quantity: number
    /** case metamask only */
    signature?: string
    start_time: number
}

/** Makes an offer. Resolves on success and throws ApiError when the backend refuses it. */
export const useMakeOfferApi = () => {
    const {
        data: makeOfferData,
        trigger: makeOfferTrigger,
        isMutating: makeOfferMutating,
        error: makeOfferError
    } = useSWRMutation('/offer', (path: string, { arg }: { arg: IOfferPayload }) => {
        const { wallet_type, ...body } = arg
        return api.post<string>(path, body, { headers: { 'wallet-type': wallet_type } })
    })

    return { makeOfferData, makeOfferTrigger, makeOfferMutating, makeOfferError }
}

import useSWR, { type SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'

import {
    ListingApiAPIGetListingResponse,
    NftApiAPIGetNFTsResponse,
    NftApiAPIGetNftCountResponse,
    NftApiAPIGetOneNftResponse,
    NftApiAPIGetTotalAttribute,
    NftApiAPISearchNftResponse
} from '@services/secondary/data-contracts'
import { api } from '@lib/api'

/** Filters for /nft/list: collection items, a wallet's NFTs. */
export interface IGetNftList {
    attributes?: string[]
    contract_address?: string
    wallet_address?: string
    limit?: number
    max_price?: string
    min_price?: string
    name?: string
    order_by?: 'created_at' | 'price' | 'best_offer' | 'received'
    sort?: 'asc' | 'desc'
    status?: string
    currency?: string
    cursor?: string
}

// IGetNftCount is IGetNftList without its paging: /nft/count takes the filters
// and nothing else. Spelling the fields out again rather than Omit<>-ing them
// is deliberate -- this type is also the SWR cache key below, and a key that
// could carry a cursor would refetch the count on every page, which is exactly
// what moving it off /nft/list was for.
interface IGetNftCount {
    attributes?: string[]
    contract_address?: string
    wallet_address?: string
    max_price?: string
    min_price?: string
    name?: string
    status?: string
    currency?: string
}

// nftCountFilters narrows a list request to the count's half of it, so the two
// requests are always asked about the same rows.
export const nftCountFilters = (filter: IGetNftList): IGetNftCount => ({
    attributes: filter?.attributes,
    contract_address: filter?.contract_address,
    wallet_address: filter?.wallet_address,
    max_price: filter?.max_price,
    min_price: filter?.min_price,
    name: filter?.name,
    status: filter?.status,
    currency: filter?.currency
})

// The list and the count take the same filter set, so they share its encoding: the
// attributes comma-joined and every empty value dropped, or the count filters on
// something the list does not.
const toNftQuery = ({ attributes, ...filters }: IGetNftList | IGetNftCount) =>
    Object.fromEntries(Object.entries({ ...filters, attributes: attributes?.join(',') }).filter(([, value]) => !!value))

/** A page of NFTs matching the filters. Pass null to wait. */
export const useNftList = (params: IGetNftList | null, config?: SWRConfiguration<NftApiAPIGetNFTsResponse>) =>
    useSWR(
        params ? (['/nft/list', params] as const) : null,
        ([path, filters]) => api.get<NftApiAPIGetNFTsResponse>(path, { query: toNftQuery(filters), auth: false }),
        config
    )

// How many NFTs match, for the "N results" line.
//
// It is a separate request from the page on purpose. The page is bounded by
// its limit at any depth; the count is not bounded at all -- on the largest
// collection a name filter can take seconds to prove its answer is small --
// and while they arrived together every grid waited for the slower one.
// Keyed on the filters alone, SWR serves the whole cursor walk from one
// response and only asks again when the filter itself changes.
export const useNftCount = (filters: IGetNftCount | null, config?: SWRConfiguration<NftApiAPIGetNftCountResponse>) =>
    useSWR(
        filters ? (['/nft/count', filters] as const) : null,
        ([path, filters]) => api.get<NftApiAPIGetNftCountResponse>(path, { query: toNftQuery(filters), auth: false }),
        config
    )

/** One NFT's detail. */
export const useNftDetail = (nftId: string | null, config?: SWRConfiguration<NftApiAPIGetOneNftResponse>) =>
    useSWR(nftId ? `/nft/${nftId}` : null, (path: string) => api.get<NftApiAPIGetOneNftResponse>(path, { auth: false }), config)

/** Query for /listing/list: an NFT's listings, optionally one wallet's. */
export interface IReqGetNftListing {
    contract_address?: string
    limit?: number
    nft_id?: string
    order_by?: 'start_time' | 'end_time' | 'price' | 'quantity'
    page?: number
    sort?: 'asc' | 'desc'
    wallet_address?: string
}

/** A page of listings, cheapest first unless the params say otherwise. Pass null to wait. */
export const useListingList = (params: IReqGetNftListing | null, config?: SWRConfiguration<ListingApiAPIGetListingResponse>) =>
    useSWR(
        params ? (['/listing/list', params] as const) : null,
        ([path, { order_by = 'price', sort = 'asc', ...rest }]) =>
            api.get<ListingApiAPIGetListingResponse>(path, { query: { ...rest, order_by, sort }, auth: false }),
        config
    )

/** Query for /activity/list on the NFT detail page's history section. */
interface IReqGetNftHistory {
    contract_address?: string
    event_name?: 'transfer' | 'list' | 'offers' | 'all' | 'expire' | 'cancel' | 'sold'
    limit: number
    name?: string
    nft_id?: string
    page: number
    token_id?: string
    wallet_address?: string
}
export interface IResGetNftHistoryItem {
    event_name: string
    nft_id: string
    nft_image: string
    nft_name: string
    price: number
    quantity: number
    from: string
    to: string
    date: number
    is_expired: false
    currency: string
    offer_id: string
    token_id: string
    tx_hash: string
}
export interface IResGetNftHistory {
    activities: IResGetNftHistoryItem[]
    pagination: {
        currentPage: number
        hasNextPage: boolean
    }
}

/** A page of one NFT's activity. Pass null to wait. */
export const useNftActivity = (params: IReqGetNftHistory | null, config?: SWRConfiguration<IResGetNftHistory>) =>
    useSWR(
        params ? (['/activity/list', params] as const) : null,
        ([path, query]) => api.get<IResGetNftHistory>(path, { query, auth: false }),
        config
    )

interface INFTPayload {
    limit?: number
    name?: string
}

/** NFT search in the navbar, fired as the user types. */
export const useSearcNFTApi = () => {
    const {
        data: searchNFTData,
        trigger: searchNFTTrigger,
        isMutating: searchNFTMutating,
        error: searchNFTError,
        reset: resetNFTData
    } = useSWRMutation('/nft/search', (path: string, { arg }: { arg: INFTPayload }) =>
        api.get<NftApiAPISearchNftResponse>(path, { query: arg, auth: false })
    )

    return { searchNFTData, searchNFTTrigger, searchNFTMutating, searchNFTError, resetNFTData }
}

/** Every trait value in a collection, with counts. Pass null to wait. */
export const useNftTotalAttributes = (contractAddress: string | null) =>
    useSWR(contractAddress ? `/nft/total-attribute/${contractAddress}` : null, (path: string) =>
        api.get<NftApiAPIGetTotalAttribute>(path)
    )

import useSWR, { type SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'

import {
    CollectionApiAPIGetCollectionListResponse,
    CollectionApiAPISearchCollectionListResponse
} from '@services/secondary/data-contracts'
import { api } from '@lib/api'

export interface ICollectionPayload {
    contract_addresses?: string
    end_date?: number
    language?: string
    limit?: number
    order_by?: string
    page?: number
    sort?: 'asc' | 'desc'
    start_date?: number
}

export interface ICollectionTrendingPayload {
    end_date?: number
    limit?: number
    page?: number
    sort?: 'asc' | 'desc'
    start_date?: number
}

interface ISearchCollectionPayload {
    contract_address?: string
    limit?: number
    name?: string
}

/** A page of collections (explore page, new collections on the home page). Pass null to wait. */
export const useCollectionList = (
    params: ICollectionPayload | null,
    config?: SWRConfiguration<CollectionApiAPIGetCollectionListResponse>
) =>
    useSWR(
        params ? (['/collection/list', params] as const) : null,
        ([path, query]) => api.get<CollectionApiAPIGetCollectionListResponse>(path, { query, auth: false }),
        config
    )

/** Trending collections for a time window. Pass null to wait. */
export const useCollectionTrending = (
    params: ICollectionTrendingPayload | null,
    config?: SWRConfiguration<CollectionApiAPIGetCollectionListResponse>
) =>
    useSWR(
        params ? (['/collection/trending', params] as const) : null,
        ([path, query]) => api.get<CollectionApiAPIGetCollectionListResponse>(path, { query, auth: false }),
        config
    )

/** Collection search in the navbar, fired as the user types. */
export const useSearchCollectionApi = () => {
    const {
        data: searchCollectionData,
        trigger: searchCollectionTrigger,
        isMutating: searchCollectionMutating,
        error: searchCollectionError,
        reset: resetCollectionData
    } = useSWRMutation('/collection/search', (path: string, { arg }: { arg: ISearchCollectionPayload }) =>
        api.get<CollectionApiAPISearchCollectionListResponse>(path, { query: arg, auth: false })
    )

    return { searchCollectionData, searchCollectionTrigger, searchCollectionMutating, searchCollectionError, resetCollectionData }
}

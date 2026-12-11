import useSWR from 'swr'
import useSWRMutation from 'swr/mutation'

import {
    ListingApiAPICreateListingRequest,
    ListingApiAPIGetCartItemResponse,
    ListingApiAPIPostBuyRequest
} from '@services/secondary/data-contracts'
import { api } from '@lib/api'

interface ICreateListing extends ListingApiAPICreateListingRequest {
    wallet_type?: string
}

export interface IListingBuyRequest extends ListingApiAPIPostBuyRequest {
    wallet_type: string
}

/** Creates a listing. Resolves on success and throws ApiError when the backend refuses it. */
export const useCreateListing = () => {
    const {
        data: createListingData,
        trigger: createListingTrigger,
        isMutating: createListingMutating,
        error: createListingError
    } = useSWRMutation('/listing', (path: string, { arg }: { arg: ICreateListing }) => {
        const { wallet_type, ...body } = arg
        return api.post<string>(path, body, { headers: { 'wallet-type': wallet_type } })
    })

    return { createListingData, createListingTrigger, createListingMutating, createListingError }
}

/**
 * The cart's listings, re-read when the cart opens (callers `mutate()`) or its contents change.
 * Not fetched on mount: the cart lives in a provider on every page.
 */
export const useGetListingCartItems = ({ listIds }: { listIds: string[] }) =>
    useSWR(
        // Keyed even when empty, so an emptied cart resolves to [] rather than keeping the last list.
        ['/listing/cart-items', listIds.join(',')] as const,
        async ([path, listIds]) => {
            if (!listIds) return []
            const data = await api.get<ListingApiAPIGetCartItemResponse>(path, { query: { list_ids: listIds }, auth: false })
            return data?.items
        },
        {
            revalidateOnReconnect: false,
            revalidateOnMount: false,
            keepPreviousData: true
        }
    )

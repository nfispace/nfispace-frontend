import useSWR from 'swr'
import useSWRMutation from 'swr/mutation'

import {
    NftDropApiAPIGetNFTDropResponse,
    NftDropApiAPIGetWhitelistAddressResponse,
    NftDropApiAPIPostSubmitMintRequest,
    NftDropApiAPIPostSubmitMintResponse,
    NftDropServiceNftDropResponse
} from '@services/secondary/data-contracts'
import { api } from '@lib/api'

/**
 * The collection's drop event. Starts from the server-rendered event and is not re-read on
 * mount; callers `mutate()` when a round starts or ends. Pass a null address to keep the default.
 */
export const useGetNftDropEventListApi = ({
    contractAddress,
    defaultData
}: {
    contractAddress: string | null
    defaultData: NftDropServiceNftDropResponse
}) =>
    useSWR(
        contractAddress ? (['/nft-drop/event/list', contractAddress] as const) : null,
        ([path, contract_address]) =>
            api
                .get<NftDropApiAPIGetNFTDropResponse>(path, { query: { contract_address }, auth: false })
                .then((data) => data?.drop_event?.[0]),
        {
            revalidateOnReconnect: false,
            revalidateOnMount: false,
            fallbackData: defaultData
        }
    )

/** The wallet's whitelist allowance in each round. Pass a null wallet or rounds to wait. */
export const useGetNftDropWhitelistAddressApi = ({
    walletAddress,
    roundIds,
    triggerDropEventUpdate
}: {
    walletAddress: string | null
    roundIds: string[] | undefined
    /** Flipped when a round starts or ends; sent along so each flip reads afresh. */
    triggerDropEventUpdate: boolean
}) =>
    useSWR(
        walletAddress && roundIds
            ? ([
                  '/nft-drop/whitelist/address',
                  { round_id: roundIds.join(','), wallet_address: walletAddress, triggerDropEventUpdate }
              ] as const)
            : null,
        ([path, query]) => api.get<NftDropApiAPIGetWhitelistAddressResponse>(path, { query, auth: false }),
        { revalidateOnReconnect: false }
    )

export type TNftDropSubmitMintPayload = NftDropApiAPIPostSubmitMintRequest & { wallet_type: string }

/** Submits a mint. Throws ApiError; its `data.error_code` says why. */
export const usePostSubmitMintApi = () =>
    useSWRMutation('/nft-drop/submit-mint', (path: string, { arg }: { arg: TNftDropSubmitMintPayload }) => {
        const { wallet_type, ...body } = arg
        return api.post<NftDropApiAPIPostSubmitMintResponse>(path, body, { headers: { 'wallet-type': wallet_type } })
    })

import useSWR, { type SWRConfiguration } from 'swr'

import { ActivityApiAPIGetActivityWithContractAddressResponse } from '@services/secondary/data-contracts'
import { api } from '@lib/api'

export interface IGetNftActivityList {
    wallet_address?: string
    contract_address?: string
    event_name?: 'transfer' | 'list' | 'offers' | 'all' | 'cancel' | 'sold'
    limit?: number
    page?: number
    name?: string
}

/** Activity rows for a collection or a wallet. Pass null to wait. */
export const useActivityList = (params: IGetNftActivityList | null, config?: SWRConfiguration) =>
    useSWR(
        params ? (['/activity/list', params] as const) : null,
        ([path, query]) => api.get<ActivityApiAPIGetActivityWithContractAddressResponse>(path, { query, auth: false }),
        config
    )

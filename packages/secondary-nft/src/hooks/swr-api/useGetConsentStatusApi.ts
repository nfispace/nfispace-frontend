import useSWR from 'swr'

import { ConsentApiAPIGetStatusByWalletResponse } from '@services/secondary/data-contracts'
import { api } from '@lib/api'

interface IConsentStatusParams {
    proposalId: string
    walletType: string
    /** Not sent, the token says who is asking; it keys the cache so one wallet never sees another's answer. */
    walletAddress: string
}

/** Whether the logged-in wallet has accepted a proposal. Pass null to wait. */
export const useConsentStatus = (params: IConsentStatusParams | null) =>
    useSWR(
        params ? ([`/consent/status/${params.proposalId}`, params.walletType, params.walletAddress] as const) : null,
        ([path, walletType]) => api.get<ConsentApiAPIGetStatusByWalletResponse>(path, { headers: { 'wallet-type': walletType } })
    )

import useSWRMutation from 'swr/mutation'

import { ConsentApiAPIPostSubmitConsent } from '@services/secondary/data-contracts'
import { api } from '@lib/api'

interface IAcceptConsentPayload {
    walletType: string
    data: ConsentApiAPIPostSubmitConsent
}

/** Records the wallet's answer to a proposal. Throws ApiError when the backend refuses it. */
export const useAcceptConsentApi = () => {
    const {
        trigger: acceptConsentTrigger,
        isMutating: acceptConsentMutating,
        error: acceptConsentError
    } = useSWRMutation('/consent/submit', (path: string, { arg }: { arg: IAcceptConsentPayload }) =>
        api.post<unknown>(path, arg.data, { headers: { 'wallet-type': arg.walletType } })
    )

    return { acceptConsentTrigger, acceptConsentMutating, acceptConsentError }
}

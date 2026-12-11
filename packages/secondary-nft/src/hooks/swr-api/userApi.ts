import useSWRMutation from 'swr/mutation'

import { WalletApiAPISearchWalletResponse } from '@services/secondary/data-contracts'
import { api } from '@lib/api'

interface ISearchUserPayload {
    limit?: number
    wallet_address?: string
}

/** Wallet search in the navbar, fired as the user types. */
export const useSearchUserApi = () => {
    const {
        data: searchUserData,
        trigger: searchUserTrigger,
        isMutating: searchUserMutating,
        error: searchUserError,
        reset: resetUserData
    } = useSWRMutation('/wallet/search', (path: string, { arg }: { arg: ISearchUserPayload }) =>
        api.get<WalletApiAPISearchWalletResponse>(path, { query: arg, auth: false })
    )

    return { searchUserData, searchUserTrigger, searchUserMutating, searchUserError, resetUserData }
}

import useSWRMutation from 'swr/mutation'

import { TransactionApiAPIGetTransactionStatusResponse } from '@services/secondary/data-contracts'
import { api } from '@lib/api'

interface IGetTransactionPayload {
    tx_hash?: string
}

/** One status read of a submitted transaction; waitForTransaction polls it. Throws on failure. */
export const useGetTransaction = () => {
    const {
        data: getTransactionData,
        trigger: getTransactionTrigger,
        isMutating: getTransactionMutating,
        error: getTransactionError
    } = useSWRMutation('/transaction', (path: string, { arg }: { arg: IGetTransactionPayload }) =>
        api.get<TransactionApiAPIGetTransactionStatusResponse>(path, { query: arg })
    )

    return { getTransactionData, getTransactionTrigger, getTransactionMutating, getTransactionError }
}

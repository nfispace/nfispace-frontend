import useTranslation from 'next-translate/useTranslation'

import { isTransactionPendingError, waitForTransaction } from '@helpers/transaction-helper'
import { useGetTransaction } from '@hooks/swr-api/transactionApi'

import { IFlowErrorMessage } from './nftDetailHelpers'

interface ISettleHandlers {
    onSuccess: () => void | Promise<void>
    onFailure: (wording: IFlowErrorMessage) => void
    failureWording?: () => IFlowErrorMessage
}

/** Error wordings and transaction polling shared by every NFT detail flow. */
export const useTransactionFeedback = () => {
    const { t } = useTranslation()
    const { getTransactionTrigger } = useGetTransaction()

    const occurredWording = (): IFlowErrorMessage => ({
        title: t('secondary:ERROR_TITLE_OCCURRED'),
        message: t('secondary:ERROR_MESSAGE_OCCURRED')
    })

    const paymentUnsuccessWording = (): IFlowErrorMessage => ({
        title: t('secondary:ERROR_TITLE_PAYMENT_UNSUCCESS'),
        message: t('secondary:ERROR_MESSAGE_PAYMENT_UNSUCCESS')
    })

    /**
     * A request that left our hands but never came back is not a failure: it may still land on
     * chain, and "transaction failed, contact support" is a message we can't take back.
     */
    const unsettledWording = (error: unknown, fallback = occurredWording): IFlowErrorMessage => {
        if (isTransactionPendingError(error)) {
            return {
                title: t('secondary:ERROR_TITLE_TRANSACTION_PENDING'),
                message: t('secondary:ERROR_MESSAGE_TRANSACTION_PENDING')
            }
        }
        return fallback()
    }

    /**
     * Polls the transaction status with a deadline, so a transaction that never settles (or a
     * status endpoint that stops answering) can't leave the loading modal spinning forever.
     */
    const settleTransaction = async (txHash: string, handlers: ISettleHandlers) => {
        const fallback = handlers.failureWording ?? occurredWording
        try {
            const transaction = await waitForTransaction({ txHash, fetchStatus: getTransactionTrigger })
            if (transaction?.status === 'success') {
                await handlers.onSuccess()
            } else {
                handlers.onFailure(fallback())
            }
        } catch (error) {
            handlers.onFailure(unsettledWording(error, fallback))
        }
    }

    return { occurredWording, paymentUnsuccessWording, unsettledWording, settleTransaction }
}

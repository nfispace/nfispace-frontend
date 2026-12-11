import { withTimeout } from '@helpers/transaction-helper'
import { useCancelListContract } from '@hooks/contract/listing/useListingContract'
import { useGetSignature } from '@hooks/swr-api/signatureApi'
import { useIsWeb3Wallet } from '@hooks/useIsWeb3Wallet'
import { useCancelListingNft } from '@hooks/useNftFlow'
import { ListingServiceListingResponse } from '@services/secondary/data-contracts'

import { IFlowErrorMessage, INftFlowParams, parseTradeMessage } from './nftDetailHelpers'
import { useTransactionFeedback } from './useTransactionFeedback'

type CancelListingProcess = ReturnType<typeof useCancelListingNft>['flowCancelListing']['process']

interface IUseCancelListingFlowParams extends Pick<INftFlowParams, 'refreshData' | 'setCurrentFlow'> {
    ownerListing?: ListingServiceListingResponse
}

export const useCancelListingFlow = ({ refreshData, setCurrentFlow, ownerListing }: IUseCancelListingFlowParams) => {
    const isWeb3Wallet = useIsWeb3Wallet()
    const { flowCancelListing, setflowCancelListing } = useCancelListingNft()
    const { onRequest: onRequestCancelList } = useCancelListContract()
    const { signatureTrigger } = useGetSignature()
    const { occurredWording, unsettledWording, settleTransaction } = useTransactionFeedback()

    const closeModal = (process: CancelListingProcess) => {
        setflowCancelListing((f) => ({ ...f, process, isVisibleModal: false }))
    }

    const showError = (errorMessage: IFlowErrorMessage) => {
        setflowCancelListing((f) => ({ ...f, process: 'error', isVisibleModal: true, errorMessage }))
    }

    const open = () => {
        setflowCancelListing((f) => ({ ...f, process: 'cancel', isVisibleModal: true, cancelItem: ownerListing }))
        setCurrentFlow('flowCancelListing')
    }

    const cancelListing = async () => {
        setflowCancelListing((f) => ({ ...f, process: 'loading', isVisibleModal: true }))
        try {
            const signature = await signatureTrigger({ listing_id: ownerListing?.id })

            const cancelResponse = await withTimeout(
                onRequestCancelList({
                    listTradeMessage: parseTradeMessage(signature?.payload),
                    signature: signature?.signature,
                    isV2: Number(signature?.market_version) === 2
                })
            )

            if (cancelResponse?.hash) {
                await settleTransaction(cancelResponse.hash, {
                    onSuccess: async () => {
                        await refreshData()
                        setflowCancelListing((f) => ({ ...f, process: 'cancelSuccessful', isVisibleModal: true }))
                    },
                    onFailure: showError
                })
            } else {
                showError(occurredWording())
            }
        } catch (error) {
            showError(unsettledWording(error))
        }
    }

    const confirmCancel = () => {
        if (isWeb3Wallet) {
            cancelListing()
        }
    }

    return { flowCancelListing, open, confirmCancel, closeModal }
}

export type CancelListingFlow = ReturnType<typeof useCancelListingFlow>

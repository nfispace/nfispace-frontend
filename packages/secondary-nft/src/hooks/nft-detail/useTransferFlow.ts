import { useState } from 'react'
import { useSelector } from 'react-redux'

import { withTimeout } from '@helpers/transaction-helper'
import { useTransferContract } from '@hooks/contract/transfer/useTransferContract'
import { useIsWeb3Wallet } from '@hooks/useIsWeb3Wallet'
import { useTransferNft } from '@hooks/useNftFlow'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { ListingServiceListingResponse } from '@services/secondary/data-contracts'

import { IFlowErrorMessage, INftFlowParams } from './nftDetailHelpers'
import { useTransactionFeedback } from './useTransactionFeedback'

type TransferProcess = ReturnType<typeof useTransferNft>['flowTransfer']['process']

interface IUseTransferFlowParams extends Omit<INftFlowParams, 'currentFlow'> {
    isOwner: boolean
    ownerNftQuantity?: number
    ownerListing?: ListingServiceListingResponse
}

export const useTransferFlow = ({
    nftDetail,
    refreshData,
    setCurrentFlow,
    isOwner,
    ownerNftQuantity,
    ownerListing
}: IUseTransferFlowParams) => {
    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const isWeb3Wallet = useIsWeb3Wallet()
    const { flowTransfer, setFlowTransfer } = useTransferNft()
    const { onRequest: onRequestTransfer } = useTransferContract()
    const { occurredWording, unsettledWording, settleTransaction } = useTransactionFeedback()
    const [visibleDisclaimer, setVisibleDisclaimer] = useState(false)

    const closeModal = (process: TransferProcess) => {
        setFlowTransfer((f) => ({ ...f, process, isVisibleModal: false }))
    }

    const showError = (errorMessage: IFlowErrorMessage) => {
        setFlowTransfer((f) => ({ ...f, process: 'error', isVisibleModal: true, errorMessage }))
    }

    /** Opens the transfer modal, or a disclaimer when nothing unlisted is left to transfer. */
    const open = () => {
        const transferableQuantity = ownerNftQuantity - (ownerListing?.quantity || 0)

        if (walletAddress && isWeb3Wallet && isOwner && transferableQuantity) {
            setFlowTransfer((f) => ({ ...f, process: 'transfer', isVisibleModal: true }))
            setCurrentFlow('flowTransfer')
        } else {
            setVisibleDisclaimer(true)
        }
    }

    const closeDisclaimer = () => setVisibleDisclaimer(false)

    const transfer = async (toAddress: string, quantity: number) => {
        try {
            const request = {
                nftContractAddress: nftDetail?.detail?.contract_address,
                to: toAddress,
                tokenId: nftDetail?.detail?.token_id,
                amount: quantity,
                type: nftDetail?.detail?.token_standard
            }

            setFlowTransfer((f) => ({ ...f, process: 'loading', isVisibleModal: true, payload: request }))

            const transferResponse = await withTimeout(onRequestTransfer(request))

            if (transferResponse?.hash) {
                await settleTransaction(transferResponse.hash, {
                    onSuccess: async () => {
                        await refreshData()
                        setFlowTransfer((f) => ({
                            ...f,
                            process: 'transferSuccessful',
                            isVisibleModal: true,
                            txHash: transferResponse?.hash || ''
                        }))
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

    return { flowTransfer, visibleDisclaimer, open, closeDisclaimer, transfer, closeModal }
}

export type TransferFlow = ReturnType<typeof useTransferFlow>

import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

import { withTimeout } from '@helpers/transaction-helper'
import { useGetIsApprovedForAllContract, useSetApprovalForAllContract } from '@hooks/contract/kap/useKAP'
import { useAcceptOfferContract } from '@hooks/contract/offer/useOfferContract'
import { useGetSignature } from '@hooks/swr-api/signatureApi'
import { useIsWeb3Wallet } from '@hooks/useIsWeb3Wallet'
import { useAcceptNft } from '@hooks/useNftFlow'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { getNFTOperatorAddress } from '@utils/get-login-info'
import { OfferServiceOffer } from '@services/secondary/data-contracts'

import { IFlowErrorMessage, INftFlowParams, parseTradeMessage } from './nftDetailHelpers'
import { useTransactionFeedback } from './useTransactionFeedback'

type AcceptProcess = ReturnType<typeof useAcceptNft>['flowAccept']['process']

interface IUseAcceptOfferFlowParams extends INftFlowParams {
    bestOffer?: OfferServiceOffer
}

export const useAcceptOfferFlow = ({
    nftDetail,
    refreshData,
    currentFlow,
    setCurrentFlow,
    bestOffer
}: IUseAcceptOfferFlowParams) => {
    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const isWeb3Wallet = useIsWeb3Wallet()
    const { flowAccept, setFlowAccept } = useAcceptNft()
    const { onRequest: onRequestGetIsApprovedForAll } = useGetIsApprovedForAllContract()
    const { onRequest: onRequestSetApprovalForAll } = useSetApprovalForAllContract()
    const { onRequest: onRequestAcceptOffer } = useAcceptOfferContract()
    const { signatureTrigger } = useGetSignature()
    const { occurredWording, unsettledWording, settleTransaction } = useTransactionFeedback()

    const [selectedOffer, setSelectedOffer] = useState<OfferServiceOffer>(undefined)
    const [isHighestOffer, setIsHighestOffer] = useState<boolean>(true)

    useEffect(() => {
        if (isHighestOffer) {
            setSelectedOffer(bestOffer)
        }
    }, [isHighestOffer, bestOffer])

    const closeModal = (process: AcceptProcess) => {
        setFlowAccept((f) => ({ ...f, process, isVisibleModal: false }))
    }

    const showError = (errorMessage: IFlowErrorMessage) => {
        setFlowAccept((f) => ({ ...f, process: 'error', isVisibleModal: true, errorMessage }))
    }

    const openBestOffer = () => {
        setIsHighestOffer(true)
        setFlowAccept((f) => ({ ...f, process: 'accept', isVisibleModal: true }))
        setCurrentFlow('flowAccept')
    }

    const openOffer = (offer: OfferServiceOffer) => {
        setIsHighestOffer(false)
        setSelectedOffer(offer)
        setCurrentFlow('flowAccept')
        setFlowAccept((f) => ({ ...f, process: 'accept', isVisibleModal: true }))
    }

    const acceptOffer = async () => {
        try {
            setFlowAccept((f) => ({ ...f, process: 'loading', isVisibleModal: true }))

            const signature = await signatureTrigger({ offer_id: selectedOffer?.id })

            const operator = await getNFTOperatorAddress()
            const isApprovedForAll = await onRequestGetIsApprovedForAll({
                contractAddress: nftDetail?.detail?.contract_address,
                owner: walletAddress,
                operator
            })

            if (!isApprovedForAll) {
                const approved = await withTimeout(
                    onRequestSetApprovalForAll({
                        contractAddress: nftDetail?.detail?.contract_address,
                        operator,
                        approved: true
                    })
                )

                if (!approved) {
                    showError(occurredWording())
                    return
                }
            }

            const acceptRequest = {
                offerMessage: parseTradeMessage(signature?.payload),
                signature: signature?.signature,
                // Only used by the contract for ERC-1155 offers
                acceptAmount: `${selectedOffer?.quantity}`,
                isV2: Number(selectedOffer?.market_version) === 2
            }

            const acceptResponse = await withTimeout(onRequestAcceptOffer(acceptRequest))

            if (acceptResponse?.hash) {
                // The success modal reads the payload and tx hash
                setFlowAccept((f) => ({ ...f, payload: acceptRequest, txHash: acceptResponse?.hash }))

                await settleTransaction(acceptResponse.hash, {
                    onSuccess: async () => {
                        await refreshData()
                        setFlowAccept((f) => ({ ...f, process: 'acceptSuccessful', isVisibleModal: true }))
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

    const confirmAccept = async () => {
        setFlowAccept((f) => ({ ...f, currentAcceptOffer: selectedOffer }))
        if (isWeb3Wallet && currentFlow === 'flowAccept') {
            await acceptOffer()
        }
    }

    return { flowAccept, selectedOffer, openBestOffer, openOffer, confirmAccept, closeModal }
}

export type AcceptOfferFlow = ReturnType<typeof useAcceptOfferFlow>

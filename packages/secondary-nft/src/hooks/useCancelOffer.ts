import useTranslation from 'next-translate/useTranslation'
import { Dispatch, SetStateAction, useState } from 'react'

import { isTransactionPendingError, waitForTransaction, withTimeout } from '@helpers/transaction-helper'
import { ICancelOfferProps, useCancelOfferContract } from '@hooks/contract/offer/useOfferContract'
import { useGetSignature } from '@hooks/swr-api/signatureApi'

import { useGetTransaction } from './swr-api/transactionApi'
import { useIsWeb3Wallet } from './useIsWeb3Wallet'

interface IUseCancelProps {
    currentFlow: 'accept' | 'cancel'
    setCurrentFlow: Dispatch<SetStateAction<'accept' | 'cancel'>>
}

const useCancel = (props: IUseCancelProps) => {
    const { currentFlow, setCurrentFlow } = props
    const { t } = useTranslation()
    const { getTransactionTrigger } = useGetTransaction()
    const { signatureTrigger } = useGetSignature()
    const { onRequest: onRequestCancelOffer } = useCancelOfferContract()

    const isWeb3Wallet = useIsWeb3Wallet()
    const [flowCancel, setFlowCancel] = useState<{
        process:
            | 'cancel' // Note : open modal cancel offer
            | 'cancelOfferSuccess' // Note : open cancel offer success modal
            | 'loading' // Note : open loading modal
            | 'error' // Note : open error modal
        isVisibleModal?: boolean
        offerDetail?: any
        payloadAPI?: {
            offerID: string
            marketVersion?: string
        }
        errorMessage?: {
            title: string
            message: string
        }
    }>({
        process: 'cancel',
        isVisibleModal: false,
        errorMessage: {
            title: t('secondary:ERROR_TITLE_OCCURRED'),
            message: t('secondary:ERROR_MESSAGE_OCCURRED')
        }
    })
    // Note : Function handle flow cancel
    const openCancelModal = (offerDetail: any) => {
        setCurrentFlow('cancel')
        setFlowCancel({
            ...flowCancel,
            process: 'cancel',
            isVisibleModal: true,
            offerDetail: {
                collectionName: offerDetail.collectionName,
                name: offerDetail.name,
                src: offerDetail.src,
                quantity: offerDetail.quantity,
                offerPrice: offerDetail.offerPrice
            },
            payloadAPI: {
                offerID: offerDetail.offerID,
                marketVersion: offerDetail.marketVersion
            }
        })
    }
    // Error Modal
    const openErrorModal = (errorMessage?: { title: string; message: string }) => {
        setCurrentFlow('cancel')
        setFlowCancel({
            ...flowCancel,
            process: 'error',
            isVisibleModal: true,
            offerDetail: {
                collectionName: '',
                name: '',
                src: '',
                quantity: 0,
                offerPrice: 0
            },
            payloadAPI: {
                offerID: ''
            },
            errorMessage: errorMessage ?? {
                title: t('secondary:ERROR_TITLE_OCCURRED'),
                message: t('secondary:ERROR_MESSAGE_OCCURRED')
            }
        })
    }

    // Noted : a request that left our hands but never came back is not a failure --
    // the cancel may well be on chain, so it is not reported as one.
    const closeOnUnsettled = (error: unknown) => {
        openErrorModal(
            isTransactionPendingError(error)
                ? {
                      title: t('secondary:ERROR_TITLE_TRANSACTION_PENDING'),
                      message: t('secondary:ERROR_MESSAGE_TRANSACTION_PENDING')
                  }
                : undefined
        )
    }

    // Noted : replaces a bare setInterval that had no deadline -- a transaction that
    // never settled left the loading modal spinning with no way out but a reload.
    const settleCancelOfferTransaction = async (txHash: string) => {
        try {
            const transaction = await waitForTransaction({ txHash, fetchStatus: getTransactionTrigger })
            if (transaction?.status === 'success') {
                openCancelSuccessModal()
            } else {
                openErrorModal()
            }
        } catch (error) {
            closeOnUnsettled(error)
        }
    }

    const openCancelSuccessModal = () => {
        if (currentFlow === 'cancel') {
            setFlowCancel((flowCancel) => ({ ...flowCancel, process: 'cancelOfferSuccess', isVisibleModal: true }))
        }
    }

    // reset initial state and close modal
    const resetInitialStateCancelOfferFlow = () => {
        if (currentFlow === 'cancel') {
            setFlowCancel({
                ...flowCancel,
                process: 'cancel',
                isVisibleModal: false,
                offerDetail: {
                    collectionName: '',
                    name: '',
                    src: '',
                    quantity: 0,
                    offerPrice: 0
                },
                payloadAPI: {
                    offerID: ''
                }
            })
        }
    }

    const submitCancelModal = async () => {
        if (currentFlow === 'cancel') {
            if (isWeb3Wallet) {
                // Noted : Open loading modal (use for now, if confirm flow will change to block confirm modal)
                setFlowCancel((flowCancel) => ({
                    ...flowCancel,
                    process: 'loading',
                    isVisibleModal: true
                }))
                try {
                    // Noted : Call signature API
                    const signatureResponse = await signatureTrigger({ offer_id: flowCancel?.payloadAPI?.offerID })
                    if (signatureResponse?.payload) {
                        const sigNaturePayload = JSON.parse(signatureResponse?.payload)
                        const offerCancelPlayload = {
                            ...sigNaturePayload,
                            price: (sigNaturePayload?.price).toLocaleString('fullwide', { useGrouping: false })
                        } as {
                            owner: string
                            nftType: string
                            nftTokenAddress: string
                            nftTokenId: string
                            amount: string
                            kap20TokenAddress: string
                            price: string
                            startTime: string
                            endTime: string
                        }
                        // Noted : Call smart contract offer accept, case web3 wallet only.
                        // Wrapped because a wallet that takes the request and then goes
                        // quiet never settles this promise, and the status polling below
                        // is only reached once it does.
                        const cancelResponse = await withTimeout(
                            onRequestCancelOffer({
                                offerMessage: {
                                    owner: `${offerCancelPlayload?.owner}`,
                                    nftType: `${offerCancelPlayload?.nftType}`,
                                    nftTokenAddress: `${offerCancelPlayload?.nftTokenAddress}`,
                                    nftTokenId: `${offerCancelPlayload?.nftTokenId}`,
                                    amount: `${offerCancelPlayload?.amount}`,
                                    kap20TokenAddress: `${offerCancelPlayload?.kap20TokenAddress}`,
                                    price: `${offerCancelPlayload?.price}`,
                                    startTime: `${offerCancelPlayload?.startTime}`,
                                    endTime: `${offerCancelPlayload?.endTime}`
                                } as unknown as ICancelOfferProps['offerMessage'],
                                signature: signatureResponse?.signature,
                                isV2: Number(flowCancel?.payloadAPI?.marketVersion) === 2
                            })
                        )
                        if (cancelResponse?.hash) {
                            await settleCancelOfferTransaction(cancelResponse.hash)
                        } else {
                            openErrorModal()
                        }
                    } else {
                        // case : get signature error (API)
                        openErrorModal()
                    }
                } catch (error) {
                    closeOnUnsettled(error)
                }
            }
        }
    }


    return {
        flowCancel,
        openCancelModal,
        submitCancelModal,
        resetInitialStateCancelOfferFlow
    }
}

export default useCancel

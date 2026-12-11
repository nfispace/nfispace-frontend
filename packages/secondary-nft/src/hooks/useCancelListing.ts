import useTranslation from 'next-translate/useTranslation'
import { Dispatch, SetStateAction, useState } from 'react'

import { isTransactionPendingError, waitForTransaction, withTimeout } from '@helpers/transaction-helper'
import { ICancelListProps, useCancelListContract } from '@hooks/contract/listing/useListingContract'
import { useGetSignature } from '@hooks/swr-api/signatureApi'
import { useGetTransaction } from '@hooks/swr-api/transactionApi'

import { useIsWeb3Wallet } from './useIsWeb3Wallet'

type FlowType = 'listing' | 'editListing' | 'transfer' | 'cancelListing' | 'buynow'
type SrcType = 'IMAGE' | 'VIDEO' | 'IDENTICON'

interface ICancelListingDetail {
    collectionName: string
    name: string
    src: string
    srcType: SrcType
    quantity?: number
    listingId?: string
}

interface IUseCancelListingProps {
    currentFlow: FlowType
    setCurrentFlow: Dispatch<SetStateAction<FlowType>>
}

const useCancelListing = ({ currentFlow, setCurrentFlow }: IUseCancelListingProps) => {
    const { t } = useTranslation()
    const isWeb3Wallet = useIsWeb3Wallet()

    const { signatureTrigger } = useGetSignature()
    const { getTransactionTrigger } = useGetTransaction()
    const { onRequest: onRequestCancelList } = useCancelListContract()

    const [flowCancelListing, setFlowCancelListing] = useState<{
        process:
            | 'cancelListing' // Note : open modal listing nft
            | 'loading' // Note : open loading modal
            | 'cancelListingSuccessful' // Note : open cancel listing success modal
            | 'error' // Note : open error modal
        isVisibleModal?: boolean
        cancelListingDetail?: ICancelListingDetail
        payloadAPI?: any
        payloadSignature?: any
        errorMessage?: {
            title: string
            message: string
        }
    }>({
        process: 'cancelListing',
        isVisibleModal: false,
        cancelListingDetail: {
            name: '',
            collectionName: '',
            src: '',
            quantity: 1,
            srcType: 'IMAGE'
        },
        payloadAPI: {
            listingId: '',
        },
        errorMessage: {
            title: t('secondary:ERROR_TITLE_OCCURRED'),
            message: t('secondary:ERROR_MESSAGE_OCCURRED')
        }
    })


    const updateFlowCancelListing = (updates: Partial<typeof flowCancelListing>) => {
        setFlowCancelListing({ ...flowCancelListing, ...updates })
    }

    // Error Modal
    const openErrorModal = (errorMessage?: { title: string; message: string }) => {
        if (currentFlow === 'cancelListing') {
            updateFlowCancelListing({
                process: 'error',
                isVisibleModal: true,
                cancelListingDetail: {
                    collectionName: '',
                    name: '',
                    src: '',
                    srcType: 'IMAGE',
                    quantity: 1
                },
                payloadAPI: {},
                payloadSignature: {},
                errorMessage: errorMessage ?? {
                    title: t('secondary:ERROR_TITLE_OCCURRED'),
                    message: t('secondary:ERROR_MESSAGE_OCCURRED')
                }
            })
        }
    }

    // Noted : a request that left our hands but never came back is not a failure --
    // the cancel may well be on chain. Saying "transaction failed" there sends the
    // reader off to support over something that is about to succeed.
    const pendingWording = () => ({
        title: t('secondary:ERROR_TITLE_TRANSACTION_PENDING'),
        message: t('secondary:ERROR_MESSAGE_TRANSACTION_PENDING')
    })

    const closeOnUnsettled = (error: unknown) => {
        openErrorModal(isTransactionPendingError(error) ? pendingWording() : undefined)
    }

    // Loading Modal
    const loadingSuccessCancelListing = () => {
        if (currentFlow === 'cancelListing') {
            updateFlowCancelListing({
                process: 'cancelListingSuccessful',
                isVisibleModal: true
            })
        }
    }


    // Noted : this used to be a bare setInterval with no deadline. A transaction that
    // never settled -- or a status endpoint that stopped answering -- left the block
    // confirmation modal spinning with no way out but a reload.
    const settleCancelTransaction = async (txHash: string) => {
        try {
            const transaction = await waitForTransaction({ txHash, fetchStatus: getTransactionTrigger })
            if (transaction?.status === 'success') {
                openCancelListSuccesModal()
            } else {
                openErrorModal()
            }
        } catch (error) {
            closeOnUnsettled(error)
        }
    }

    // Success Modal
    const openCancelListSuccesModal = () => {
        if (currentFlow === 'cancelListing') {
            updateFlowCancelListing({
                process: 'cancelListingSuccessful',
                isVisibleModal: true
            })
        }
    }

    const resetInitialStateCancellistingFlow = () => {
        if (currentFlow === 'cancelListing') {
            updateFlowCancelListing({
                process: 'cancelListing',
                isVisibleModal: false,
                cancelListingDetail: {
                    collectionName: '',
                    name: '',
                    src: '',
                    srcType: 'IMAGE',
                    quantity: 1
                },
                payloadAPI: {},
                payloadSignature: {}
            })
        }
    }

    // Listing Modal
    const openCancelListingModal = (nftDetail: ICancelListingDetail, quantity: number) => {
        setCurrentFlow('cancelListing')
        updateFlowCancelListing({
            process: 'cancelListing',
            isVisibleModal: true,
            cancelListingDetail: {
                collectionName: nftDetail.collectionName,
                name: nftDetail.name,
                src: nftDetail.src,
                srcType: nftDetail.srcType,
                quantity
            },
            payloadAPI: {
                listingId: nftDetail.listingId,
            }
        })
    }

    const submitCancelListingModal = async () => {
        if (currentFlow === 'cancelListing') {
            if (isWeb3Wallet) {
                // Noted : Open loading modal
                updateFlowCancelListing({
                    process: 'loading',
                    isVisibleModal: true
                })
                try {
                    // Noted : Call signature API
                    const signatureResponse = await signatureTrigger({ listing_id: flowCancelListing?.payloadAPI?.listingId })
                    if (signatureResponse?.payload) {
                        // call cancelList (smart contract) by payload, signature
                        const sigNaturePayload = JSON.parse(signatureResponse?.payload)
                        const listingCancelPayload = {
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
                        // Noted : Call smart contract cancel list, case metamask only.
                        // Wrapped in withTimeout because a wallet that takes the request
                        // and then goes quiet -- a dropped WalletConnect response, a
                        // closed extension window -- never settles this promise, and the
                        // status polling below is only reached once it does.
                        const cancelResponse = await withTimeout(
                            onRequestCancelList({
                                listTradeMessage: {
                                    owner: `${listingCancelPayload?.owner}`,
                                    nftType: `${listingCancelPayload?.nftType}`,
                                    nftTokenAddress: `${listingCancelPayload?.nftTokenAddress}`,
                                    nftTokenId: `${listingCancelPayload?.nftTokenId}`,
                                    amount: `${listingCancelPayload?.amount}`,
                                    kap20TokenAddress: `${listingCancelPayload?.kap20TokenAddress}`,
                                    price: `${listingCancelPayload?.price}`,
                                    startTime: `${listingCancelPayload?.startTime}`,
                                    endTime: `${listingCancelPayload?.endTime}`
                                } as unknown as ICancelListProps['listTradeMessage'],
                                signature: signatureResponse?.signature,
                                isV2: Number(signatureResponse?.market_version) === 2
                            })
                        )
                        if (cancelResponse?.hash) {
                            await settleCancelTransaction(cancelResponse.hash)
                        } else {
                            // Noted: case request cancel listing MM rejected
                            openErrorModal()
                        }
                    } else {
                        // Noted: case get signature API error
                        openErrorModal()
                    }
                } catch (error) {
                    closeOnUnsettled(error)
                }
            }
        }
    }

    return {
        flowCancelListing,
        openCancelListingModal,
        submitCancelListingModal,
        resetInitialStateCancellistingFlow,
        loadingSuccessCancelListing
    }
}

export default useCancelListing

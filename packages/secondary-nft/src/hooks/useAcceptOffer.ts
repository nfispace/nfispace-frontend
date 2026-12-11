import useTranslation from 'next-translate/useTranslation'
import { Dispatch, SetStateAction, useState } from 'react'
import { useSelector } from 'react-redux'

import { isTransactionPendingError, waitForTransaction, withTimeout } from '@helpers/transaction-helper'
import { useGetIsApprovedForAllContract, useSetApprovalForAllContract } from '@hooks/contract/kap/useKAP'
import { IAcceptOfferProps, useAcceptOfferContract } from '@hooks/contract/offer/useOfferContract'
import { useGetSignature } from '@hooks/swr-api/signatureApi'
import { useGetTransaction } from '@hooks/swr-api/transactionApi'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { getNFTOperatorAddress } from '@utils/get-login-info'

import { useIsWeb3Wallet } from './useIsWeb3Wallet'

interface IUseAcceptProps {
    currentFlow: 'accept' | 'cancel'
    setCurrentFlow: Dispatch<SetStateAction<'accept' | 'cancel'>>
}

interface IAcceptOfferDetailProps {
    collectionName: string
    name: string
    src: string
    quantity: number
    offerPrice: number
    platformFee: number
    royaltyFee: number
    total: number
    symbol: string
    offerID?: string
    offerContractAddress?: string
    txHash?: string
    marketVersion?: string
}

const useAccept = (props: IUseAcceptProps) => {
    const { currentFlow, setCurrentFlow } = props
    const { t } = useTranslation()
    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const isWeb3Wallet = useIsWeb3Wallet()
    const { getTransactionTrigger } = useGetTransaction()
    const { signatureTrigger } = useGetSignature()
    const { onRequest: onRequestGetIsApprovedForAll } = useGetIsApprovedForAllContract()
    const { onRequest: onRequestSetApprovalForAll } = useSetApprovalForAllContract()
    const { onRequest: onRequestAcceptOffer } = useAcceptOfferContract()

    const [flowAccept, setFlowAccept] = useState<{
        process:
            | 'accept' // Note : open modal accept Nft
            | 'blockConfirmation' // Note : post api accept data by tokenId , open waiting modal
            | 'loading'
            | 'acceptSuccessful' // Note : open accept success modal
            | 'error' // Note : open error modal
        isVisibleModal?: boolean
        offerDetail?: IAcceptOfferDetailProps
        payloadAPI?: {
            offerId: string
            offerContractAddress: string
            marketVersion?: string
        }
        errorMessage?: {
            title: string
            message: string
        }
    }>({
        process: 'accept',
        isVisibleModal: false,
        errorMessage: {
            title: t('secondary:ERROR_TITLE_OCCURRED'),
            message: t('secondary:ERROR_MESSAGE_OCCURRED')
        }
    })

    // Note : Function handle flow accept
    const openAcceptModal = (offerDetail: IAcceptOfferDetailProps) => {
        setCurrentFlow('accept')
        setFlowAccept({
            ...flowAccept,
            process: 'accept',
            isVisibleModal: true,
            offerDetail: {
                collectionName: offerDetail.collectionName,
                name: offerDetail.name,
                src: offerDetail.src,
                quantity: offerDetail.quantity,
                offerPrice: offerDetail.offerPrice,
                platformFee: offerDetail.platformFee,
                royaltyFee: offerDetail.royaltyFee,
                total: offerDetail.total,
                symbol: offerDetail.symbol
            },
            payloadAPI: {
                offerId: offerDetail.offerID,
                offerContractAddress: offerDetail.offerContractAddress,
                marketVersion: offerDetail.marketVersion
            }
        })
    }

    // reset initial state and close modal
    const resetInitialStateAcceptOfferFlow = () => {
        if (currentFlow === 'accept') {
            setFlowAccept({
                ...flowAccept,
                process: 'accept',
                isVisibleModal: false,
                offerDetail: {
                    collectionName: '',
                    name: '',
                    src: '',
                    quantity: 0,
                    offerPrice: 0,
                    platformFee: 0,
                    royaltyFee: 0,
                    total: 0,
                    symbol: ''
                },
                payloadAPI: {
                    offerContractAddress: '',
                    offerId: ''
                }
            })
        }
    }

    // Error Modal
    const openErrorModal = (errorMessage?: { title: string; message: string }) => {
        setCurrentFlow('accept')
        setFlowAccept({
            ...flowAccept,
            process: 'error',
            isVisibleModal: true,
            offerDetail: {
                collectionName: '',
                name: '',
                src: '',
                quantity: 0,
                offerPrice: 0,
                platformFee: 0,
                royaltyFee: 0,
                total: 0,
                symbol: ''
            },
            payloadAPI: {
                offerContractAddress: '',
                offerId: ''
            },
            errorMessage: errorMessage ?? {
                title: t('secondary:ERROR_TITLE_OCCURRED'),
                message: t('secondary:ERROR_MESSAGE_OCCURRED')
            }
        })
    }

    // Noted : a request that left our hands but never came back is not a failure --
    // the accept may well be on chain, so it is not reported as one.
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
    const settleAcceptTransaction = async (txHash: string) => {
        try {
            const transaction = await waitForTransaction({ txHash, fetchStatus: getTransactionTrigger })
            if (transaction?.status === 'success') {
                setFlowAccept((flowAccept) => ({
                    ...flowAccept,
                    offerDetail: { ...flowAccept.offerDetail, txHash }
                }))
                openAcceptSuccessModal()
            } else {
                openErrorModal()
            }
        } catch (error) {
            closeOnUnsettled(error)
        }
    }

    const submitAcceptModal = async () => {
        if (currentFlow === 'accept') {
            if (isWeb3Wallet) {
                // Noted : Open loading modal (use for now, if confirm flow will change to block confirm modal)
                setFlowAccept((flowAccept) => ({
                    ...flowAccept,
                    process: 'loading',
                    isVisibleModal: true
                }))
                try {
                    // Noted : Call signature API
                    const signatureResponse = await signatureTrigger({ offer_id: flowAccept?.payloadAPI?.offerId })
                    if (signatureResponse?.payload) {
                        // Noted : Call smart contract check approved for all, case web3 wallet only
                        const nftOperator = await getNFTOperatorAddress()
                        const IsApprovedForAll = await onRequestGetIsApprovedForAll({
                            contractAddress: flowAccept?.payloadAPI?.offerContractAddress,
                            owner: walletAddress,
                            operator: nftOperator
                        })
                        // Noted : Call smart contract set approved = true, case web3 wallet only
                        if (!IsApprovedForAll) {
                            // Noted : an approval prompt the wallet never answers hangs
                            // here, before the accept below is even attempted.
                            await withTimeout(
                                onRequestSetApprovalForAll({
                                    contractAddress: flowAccept?.payloadAPI?.offerContractAddress,
                                    operator: nftOperator,
                                    approved: true
                                })
                            )
                        }

                        const sigNaturePayload = JSON.parse(signatureResponse?.payload)
                        const offerAcceptPlayload = {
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
                        const acceptResponse = await withTimeout(
                            onRequestAcceptOffer({
                                offerMessage: {
                                    owner: `${offerAcceptPlayload?.owner}`,
                                    nftType: `${offerAcceptPlayload?.nftType}`,
                                    nftTokenAddress: `${offerAcceptPlayload?.nftTokenAddress}`,
                                    nftTokenId: `${offerAcceptPlayload?.nftTokenId}`,
                                    amount: `${offerAcceptPlayload?.amount}`,
                                    kap20TokenAddress: `${offerAcceptPlayload?.kap20TokenAddress}`,
                                    price: `${offerAcceptPlayload?.price}`,
                                    startTime: `${offerAcceptPlayload?.startTime}`,
                                    endTime: `${offerAcceptPlayload?.endTime}`
                                } as unknown as IAcceptOfferProps['offerMessage'],
                                signature: signatureResponse?.signature,
                                acceptAmount: `${flowAccept?.offerDetail?.quantity}`, // Noted : case 1155 only
                                isV2: Number(flowAccept?.payloadAPI?.marketVersion) === 2
                            })
                        )
                        if (acceptResponse?.hash) {
                            await settleAcceptTransaction(acceptResponse.hash)
                        } else {
                            openErrorModal()
                        }
                    } else {
                        // Case: get signature error (API)
                        openErrorModal()
                    }
                } catch (error) {
                    closeOnUnsettled(error)
                }
            }
        }
    }

    const openAcceptSuccessModal = () => {
        if (currentFlow === 'accept') {
            setFlowAccept((flowAccept) => ({ ...flowAccept, process: 'acceptSuccessful', isVisibleModal: true }))
        }
    }


    const blockConfirmSuccessAccept = () => {
        if (currentFlow === 'accept') {
            setFlowAccept({
                ...flowAccept,
                process: 'acceptSuccessful',
                isVisibleModal: true
            })
        }
    }

    return {
        flowAccept,
        openAcceptModal,
        resetInitialStateAcceptOfferFlow,
        submitAcceptModal,
        blockConfirmSuccessAccept,
        openErrorModal
    }
}

export default useAccept

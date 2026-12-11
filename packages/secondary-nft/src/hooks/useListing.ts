import useTranslation from 'next-translate/useTranslation'
import { Dispatch, SetStateAction, useState } from 'react'
import { useSelector } from 'react-redux'

import { ISignMessageProps } from '@helpers/sign-message-data'
import { isTransactionPendingError, withSignatureTimeout, withTimeout } from '@helpers/transaction-helper'
import { useGetIsApprovedForAllContract, useSetApprovalForAllContract } from '@hooks/contract/kap/useKAP'
import { useCreateListing } from '@hooks/swr-api/listingApi'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { signMessage } from '@utils/ethers-helpers'
import { ListingApiAPICreateListingRequest } from '@services/secondary/data-contracts'
import { getNFTOperatorAddress } from '@utils/get-login-info'
import { env } from '@lib/env'

import { useIsWeb3Wallet } from './useIsWeb3Wallet'

interface IUseListingProps {
    currentFlow: 'listing' | 'editListing' | 'transfer' | 'cancelListing' | 'buynow'
    setCurrentFlow: Dispatch<SetStateAction<'listing' | 'editListing' | 'transfer' | 'cancelListing' | 'buynow'>>
}

export interface IListingDetail {
    collectionName: string
    isVerify: boolean
    name: string
    ownedTotal: number
    src: string
    srcType: 'IMAGE' | 'VIDEO' | 'IDENTICON'
    quantity?: number
    nftContractAddress: string
    nftType: string
    id: string // Noted: id generate
    nftId: string // Noted: nft id
    price: number
    kap20TokenAddress: string
    startTime: string
    endTime: string
    currency: {
        address: string
        id: string
    }
    platform_fee: number
    royalty_fee: number
}

const useListing = (props: IUseListingProps) => {
    const { currentFlow, setCurrentFlow } = props
    const { t } = useTranslation()
    const { loginType, walletAddress } = useSelector(appSelectorAuthenicationData)
    const isWeb3Wallet = useIsWeb3Wallet()
    const { createListingTrigger } = useCreateListing()
    const { onRequest: onRequestGetIsApprovedForAll } = useGetIsApprovedForAllContract()
    const { onRequest: onRequestSetApprovalForAll } = useSetApprovalForAllContract()

    const [flowListing, setFlowListing] = useState<{
        nftType?: 'kap721' | 'kap1155'
        process:
            | 'listing' // Note : open modal listing nft
            | 'loading' // Note : open
            | 'listingSuccessful' // Note : open listing success modal
            | 'error' // Note : open error modal
        isVisibleModal?: boolean
        listingDetail?: IListingDetail // Note : information to show on the listing modal
        payloadSignature?: ISignMessageProps // Note : data request to get Signature
        payloadAPI?: ListingApiAPICreateListingRequest // Note : data request to the API
        errorMessage?: {
            title: string
            message: string
        }
    }>({
        process: 'listing',
        isVisibleModal: false,
        errorMessage: {
            title: t('secondary:ERROR_TITLE_OCCURRED'),
            message: t('secondary:ERROR_MESSAGE_OCCURRED')
        }
    })

    // Loading Modal
    const loadingSuccessListing = (quantity?: number) => {
        if (currentFlow === 'listing') {
            setFlowListing({
                ...flowListing,
                process: 'listingSuccessful',
                isVisibleModal: true, // Noted : open listing successful modal
                listingDetail: {
                    ...flowListing?.listingDetail,
                    quantity: quantity || 1
                }
            })
        }
    }
    // Error Modal
    const openSomethingWentWrongModal = (errorMessage?: { title: string; message: string }) => {
        if (currentFlow === 'listing') {
            setFlowListing({
                ...flowListing,
                process: 'error',
                isVisibleModal: true,
                listingDetail: {
                    collectionName: '',
                    isVerify: false,
                    name: '',
                    ownedTotal: 0,
                    src: '',
                    srcType: 'IMAGE',
                    quantity: 1,
                    nftContractAddress: '',
                    price: 0,
                    nftType: '',
                    nftId: null,
                    kap20TokenAddress: '',
                    startTime: '',
                    endTime: '',
                    currency: {
                        address: '',
                        id: ''
                    },
                    platform_fee: 0,
                    royalty_fee: 0,
                    id: ''
                },
                payloadAPI: {
                    currency_id: '',
                    end_time: 0,
                    nft_id: '',
                    platform_fee: 0,
                    price: 0,
                    quantity: 0,
                    royalty_fee: 0,
                    signature: '',
                    start_time: 0
                },
                payloadSignature: {
                    signMessageType: 'listing',
                    owner: '',
                    nftType: '',
                    nftTokenAddress: '',
                    nftTokenId: '',
                    amount: '',
                    kap20TokenAddress: '',
                    price: '0',
                    startTime: '',
                    endTime: ''
                },
                errorMessage: errorMessage ?? {
                    title: t('secondary:ERROR_TITLE_OCCURRED'),
                    message: t('secondary:ERROR_MESSAGE_OCCURRED')
                }
            })
        }
    }

    // Noted : an approval or signature the wallet never answered is not a failed
    // listing -- the approval may well be on chain, so it is not reported as one.
    const closeOnUnsettled = (error: unknown) => {
        if (isTransactionPendingError(error)) {
            openSomethingWentWrongModal({
                title: t('secondary:ERROR_TITLE_TRANSACTION_PENDING'),
                message: t('secondary:ERROR_MESSAGE_TRANSACTION_PENDING')
            })
            return
        }
        openSomethingWentWrongModal()
    }

    // Listing Modal
    const openListingModal = async (nft_type: 'kap721' | 'kap1155', nft_detail: IListingDetail) => {
        setCurrentFlow('listing')
        setFlowListing({
            ...flowListing,
            nftType: nft_type,
            process: 'listing',
            isVisibleModal: true,
            listingDetail: {
                ...flowListing.listingDetail,
                collectionName: nft_detail.collectionName,
                isVerify: nft_detail.isVerify,
                name: nft_detail.name,
                ownedTotal: nft_detail.ownedTotal,
                src: nft_detail.src,
                srcType: nft_detail.srcType,
                quantity: 1, // default
                price: 0, // default
                currency: nft_detail.currency,
                royalty_fee: nft_detail.royalty_fee,
                platform_fee: nft_detail.platform_fee
            },
            payloadSignature: {
                ...flowListing.payloadSignature,
                startTime: nft_detail.startTime,
                endTime: nft_detail.endTime,
                signMessageType: 'listing',
                nftType: nft_detail.nftType, // Note: could derive the type from the quantity instead
                nftTokenAddress: nft_detail.nftContractAddress,
                nftTokenId: nft_detail.nftId,
                amount: '1',
                kap20TokenAddress: nft_detail.kap20TokenAddress,
                price: '0'
            },
            payloadAPI: {
                currency_id: nft_detail.currency.id,
                end_time: Number(nft_detail.endTime),
                nft_id: nft_detail.id,
                platform_fee: nft_detail.platform_fee,
                royalty_fee: nft_detail.royalty_fee,
                price: 0, // default
                quantity: 1, // default
                start_time: Number(nft_detail.startTime)
            }
        })
    }

    const submitListingModal = async (
        price: number,
        currency: { address: string; id: string },
        quantity: number,
        date: { dateStr: string; unix: string; type?: string; value?: number },
        message?: ISignMessageProps
    ) => {
        if (currentFlow === 'listing') {
            if (isWeb3Wallet) {
                // Noted : Open loading modal
                setFlowListing({
                    ...flowListing,
                    process: 'loading',
                    isVisibleModal: true,
                    payloadSignature: {
                        signMessageType: message.signMessageType,
                        owner: message.owner,
                        nftType: message.nftType,
                        nftTokenAddress: message.nftTokenAddress,
                        nftTokenId: message.nftTokenId,
                        amount: quantity?.toString(),
                        kap20TokenAddress: currency?.address,
                        price: `${price}`,
                        startTime: message.startTime,
                        endTime: date?.unix
                    }
                })

                try {
                    // Noted : Call smart contract check approved for all, case web3wallet only
                    const nftOperator = await getNFTOperatorAddress()
                    const IsApprovedForAll = await onRequestGetIsApprovedForAll({
                        contractAddress: flowListing?.payloadSignature?.nftTokenAddress,
                        owner: walletAddress,
                        operator: nftOperator
                    })
                    // Noted : Call smart contract set approved = true, case web3wallet only
                    if (!IsApprovedForAll) {
                        // Noted : an approval prompt the wallet never answers hangs here,
                        // before the signature below is even asked for.
                        await withTimeout(
                            onRequestSetApprovalForAll({
                                contractAddress: flowListing?.payloadSignature?.nftTokenAddress,
                                operator: nftOperator,
                                approved: true
                            })
                        )
                    }

                    // Noted : Call eth request sign data and return signature. Wrapped for
                    // the same reason -- a wallet that takes the signing request and goes
                    // quiet used to leave this modal on 'loading' with no way out. This one
                    // uses the signature budget, which does not report as a pending
                    // transaction: no listing was submitted, so there is nothing to come
                    // back and check for.
                    const signature = await withSignatureTimeout(
                        signMessage(
                            {
                                signMessageType: message.signMessageType,
                                owner: message.owner,
                                nftType: message.nftType === 'kap721' ? '0' : '1',
                                nftTokenAddress: message.nftTokenAddress,
                                nftTokenId: message.nftTokenId,
                                amount: quantity?.toString(),
                                kap20TokenAddress: currency?.address,
                                price: `${price}`,
                                startTime: message.startTime,
                                endTime: date?.unix,
                                isV2: env.LISTING_MARKET_VERSION === '2'
                            },
                            loginType
                        )
                    )
                    if (signature) {
                        try {
                            await createListingTrigger({
                                wallet_type: loginType?.toLowerCase(),
                                currency_id: currency?.id,
                                end_time: Number(date?.unix),
                                market_version: env.LISTING_MARKET_VERSION,
                                nft_id: flowListing.payloadAPI.nft_id,
                                platform_fee: flowListing.payloadAPI.platform_fee,
                                price: price,
                                quantity: quantity,
                                royalty_fee: flowListing.payloadAPI.royalty_fee,
                                start_time: flowListing.payloadAPI.start_time,
                                signature: signature
                            })
                            loadingSuccessListing(quantity)
                        } catch (error) {
                            console.error(error)
                            openSomethingWentWrongModal()
                        }
                    } else {
                        openSomethingWentWrongModal()
                    }
                } catch (error) {
                    closeOnUnsettled(error)
                }
            }
        }
    }

    // Reset to initial state and close modal
    const resetInitialStatelistingFlow = () => {
        if (currentFlow === 'listing') {
            setFlowListing({
                ...flowListing,
                process: 'listing',
                isVisibleModal: false,
                listingDetail: {
                    collectionName: '',
                    isVerify: false,
                    name: '',
                    ownedTotal: 0,
                    src: '',
                    srcType: 'IMAGE',
                    quantity: 1,
                    nftContractAddress: '',
                    price: 0,
                    nftType: '',
                    nftId: null,
                    kap20TokenAddress: '',
                    startTime: '',
                    endTime: '',
                    currency: {
                        address: '',
                        id: ''
                    },
                    platform_fee: 0,
                    royalty_fee: 0,
                    id: ''
                },
                payloadAPI: {
                    currency_id: '',
                    end_time: 0,
                    nft_id: '',
                    platform_fee: 0,
                    price: 0,
                    quantity: 0,
                    royalty_fee: 0,
                    signature: '',
                    start_time: 0
                },
                payloadSignature: {
                    signMessageType: 'listing',
                    owner: '',
                    nftType: '',
                    nftTokenAddress: '',
                    nftTokenId: '',
                    amount: '',
                    kap20TokenAddress: '',
                    price: '0',
                    startTime: '',
                    endTime: ''
                }
            })
        }
    }

    return {
        flowListing,
        openListingModal,
        submitListingModal,
        resetInitialStatelistingFlow
    }
}

export default useListing

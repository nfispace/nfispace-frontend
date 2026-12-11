import useTranslation from 'next-translate/useTranslation'
import { Dispatch, SetStateAction, useState } from 'react'
import { useSelector } from 'react-redux'

import { useTransferContract } from '@hooks/contract/transfer/useTransferContract'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'

interface IUseTransfer {
    currentFlow: 'listing' | 'editListing' | 'transfer' | 'cancelListing' | 'buynow'
    setCurrentFlow: Dispatch<SetStateAction<'listing' | 'editListing' | 'transfer' | 'cancelListing' | 'buynow'>>
}

interface INftTransferDetail {
    collectionName: string
    nftName: string
    isVerify: boolean
    ownedTotal: number
    src: string
    srcType: 'IMAGE' | 'VIDEO' | 'IDENTICON'
    quantity?: number
    nftContractAddress: string
    nftType: string
    nftId: string
}

interface IPayloadTransfer {
    nftContractAddress: string
    toWalletAddress: string
    tokenId: string
    quantity?: number
}

const useTransfer = (props: IUseTransfer) => {
    const { currentFlow, setCurrentFlow } = props
    const { t } = useTranslation()
    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const { onRequest: onRequestTransfer } = useTransferContract()
    const [flowTransfer, setFlowTransfer] = useState<{
        nftType?: 'kap721' | 'kap1155'
        process:
            | 'transfer' // Note : open transfer modal
            | 'blockConfirmation' // Note : post api buy data by tokenId , open waiting modal
            | 'loading'
            | 'transferSuccessful' // Note : open success modal
            | 'error' // Note : open error modal
            | 'disclaimer-listing' // Note : open disclaimer NFT is listing modal
        isVisibleModal?: boolean
        transferDetail?: INftTransferDetail
        payloadContract?: IPayloadTransfer
        transactionDetail?: {
            txHash: string
            from: string
            to: string
        }
        errorMessage?: {
            title: string
            message: string
        }
    }>({
        process: 'transfer',
        isVisibleModal: false,
        payloadContract: {
            nftContractAddress: '',
            toWalletAddress: '',
            tokenId: '',
            quantity: 1
        },
        errorMessage: {
            title: t('secondary:ERROR_TITLE_OCCURRED'),
            message: t('secondary:ERROR_MESSAGE_OCCURRED')
        }
    })

    // Error Modal
    const openErrorModal = (errorMessage: { title: string; message: string }) => {
        setCurrentFlow('transfer')
        setFlowTransfer({
            ...flowTransfer,
            process: 'error',
            isVisibleModal: false,
            transferDetail: {
                collectionName: '',
                nftName: '',
                isVerify: null,
                ownedTotal: 0,
                src: '',
                srcType: 'IMAGE',
                quantity: 1,
                nftContractAddress: '',
                nftType: '',
                nftId: ''
            },
            payloadContract: {
                nftContractAddress: '',
                tokenId: '',
                toWalletAddress: '',
                quantity: 1
            },
            errorMessage
        })
    }
    // Transfer Modal
    const openTransferModal = (nft_type: 'kap721' | 'kap1155', nftDetail: INftTransferDetail) => {
        setCurrentFlow('transfer')
        setFlowTransfer({
            ...flowTransfer,
            nftType: nft_type,
            process: 'transfer',
            isVisibleModal: true,
            transferDetail: {
                ...flowTransfer?.transferDetail,
                collectionName: nftDetail?.collectionName,
                nftName: nftDetail?.nftName,
                isVerify: nftDetail?.isVerify,
                ownedTotal: nftDetail?.ownedTotal,
                src: nftDetail?.src,
                srcType: nftDetail?.srcType,
                quantity: nftDetail?.quantity,
                nftType: nftDetail?.nftType
            },
            payloadContract: {
                ...flowTransfer?.payloadContract,
                nftContractAddress: nftDetail?.nftContractAddress,
                tokenId: nftDetail?.nftId,
                quantity: nftDetail?.quantity
            }
        })
    }

    const submitTransferModal = async (toAddress: string, qty: number) => {
        if (currentFlow === 'transfer') {
            const { nftContractAddress, tokenId } = flowTransfer?.payloadContract
            // Noted : block confirm modal will pop up immediately after submit, then send a request for transaction details.
            setFlowTransfer((f) => ({
                ...f,
                process: 'loading',
                isVisibleModal: true,
                transactionDetail: {
                    ...f?.transactionDetail,
                    to: toAddress,
                    from: walletAddress,
                    quantity: qty
                }
            }))

            const resTransfer = await onRequestTransfer({
                nftContractAddress: nftContractAddress,
                to: toAddress,
                tokenId: tokenId,
                amount: qty,
                type: flowTransfer?.transferDetail?.nftType
            })

            if (resTransfer?.hash) {
                return resTransfer?.hash
            } else {
                // reject request on metamask
                openErrorModal({
                    title: t('secondary:ERROR_TITLE_OCCURRED'),
                    message: t('secondary:ERROR_MESSAGE_OCCURRED')
                })
                return null
            }
        }
    }

    // reset initial state and close modal
    const resetInitialStateTransferFlow = () => {
        if (currentFlow === 'transfer') {
            setFlowTransfer({
                ...flowTransfer,
                process: 'transfer',
                isVisibleModal: false,
                transferDetail: {
                    collectionName: '',
                    nftName: '',
                    isVerify: null,
                    ownedTotal: 0,
                    src: '',
                    srcType: 'IMAGE',
                    quantity: 0,
                    nftContractAddress: '',
                    nftType: '',
                    nftId: ''
                },
                payloadContract: {
                    nftContractAddress: '',
                    tokenId: '',
                    toWalletAddress: ''
                },
                transactionDetail: {
                    to: '',
                    from: '',
                    txHash: ''
                }
            })
        }
    }
    // Disclamier Modal
    const openDisclaimerIsListingModal = () => {
        setCurrentFlow('transfer')
        setFlowTransfer({
            ...flowTransfer,
            process: 'disclaimer-listing'
        })
    }

    return {
        flowTransfer,
        setFlowTransfer,
        openTransferModal,
        submitTransferModal,
        resetInitialStateTransferFlow,
        openErrorModal,
        openDisclaimerIsListingModal
    }
}

export default useTransfer

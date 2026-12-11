import useTranslation from 'next-translate/useTranslation'
import { Dispatch, SetStateAction, useState } from 'react'
import { useSelector } from 'react-redux'

import { INFTCardProps } from '@marketplace/secondary-nft-uikit/src/components/organisms/NFTCard'

import { isTransactionPendingError, waitForTransaction, withTimeout } from '@helpers/transaction-helper'
import { IBuyProps, useBuyContract } from '@hooks/contract/buy/useBuyContract'
import { useNativeBuyContract } from '@hooks/contract/buy/useNativeBuyContract'
import {
    useGetMultiCurrencyAllowanceContract,
    useSetMultiCurrencyApproveContract
} from '@hooks/contract/multi-currency/useMultiCurrencyContract'
import { useGetSignature } from '@hooks/swr-api/signatureApi'
import { useGetTransaction } from '@hooks/swr-api/transactionApi'
import useConnectWallet from '@hooks/useConnectWallet'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { getTransferRouterSpender } from '@utils/get-login-info'
import { env } from '@lib/env'

import { useIsWeb3Wallet } from './useIsWeb3Wallet'
interface IUseBuyProps {
    currentFlow: 'listing' | 'editListing' | 'transfer' | 'cancelListing' | 'buynow'
    setCurrentFlow: Dispatch<SetStateAction<'listing' | 'editListing' | 'transfer' | 'cancelListing' | 'buynow'>>
}

const useBuy = (props: IUseBuyProps) => {
    const { currentFlow, setCurrentFlow } = props
    const { t } = useTranslation()
    const { isLoggedIn, walletAddress } = useSelector(appSelectorAuthenicationData)
    const { toggleSelectWalletModal } = useConnectWallet()
    const isWeb3Wallet = useIsWeb3Wallet()

    const { signatureTrigger } = useGetSignature()
    const { getTransactionTrigger } = useGetTransaction()

    const { onRequest: onRequestGetMultiCurrencyAllowance } = useGetMultiCurrencyAllowanceContract()
    const { onRequest: onRequestSetMultiCurrencyApproveAllowance } = useSetMultiCurrencyApproveContract()
    const { onRequest: onRequestBuy } = useBuyContract()
    const { onRequest: onRequestBuyNative } = useNativeBuyContract()

    const [flowBuy, setFlowBuy] = useState<{
        process:
            | 'checkout' // Note : open modal checkout nft
            | 'blockConfirmation' // Note : post api buy data by tokenId , open waiting modal
            | 'loading'
            | 'checkoutSuccess' // Note : open checkout success modal
            | 'error' // Note : open error modal
        isVisibleModal?: boolean
        nftDetail?: INFTCardProps['detail']
        txHash?: string
        collectionName?: string
        /** Pay with the native token via SpacePortNativeRouter (wrapped-native-priced listings only) */
        payWithNative?: boolean
        errorMessage?: {
            title: string
            message: string
        }
    }>({
        process: 'checkout',
        isVisibleModal: false,
        errorMessage: {
            title: t('secondary:ERROR_TITLE_OCCURRED'),
            message: t('secondary:ERROR_MESSAGE_OCCURRED')
        }
    })

    const showBuyError = (errorMessage: { title: string; message: string }) => {
        setFlowBuy((f) => ({ ...f, process: 'error', errorMessage, isVisibleModal: true }))
    }

    const paymentUnsuccessWording = () => ({
        title: t('secondary:ERROR_TITLE_PAYMENT_UNSUCCESS'),
        message: t('secondary:ERROR_MESSAGE_PAYMENT_UNSUCCESS')
    })

    // Noted : a payment that left our hands but never came back is not a cancelled
    // order -- telling the buyer it was cancelled when it may be about to land is the
    // one message we cannot take back.
    const pendingWording = () => ({
        title: t('secondary:ERROR_TITLE_TRANSACTION_PENDING'),
        message: t('secondary:ERROR_MESSAGE_TRANSACTION_PENDING')
    })

    // Noted : replaces a bare setInterval that had no deadline -- a transaction that
    // never settled left the loading modal spinning with no way out but a reload.
    const settleBuyTransaction = async (txHash: string) => {
        try {
            const transaction = await waitForTransaction({ txHash, fetchStatus: getTransactionTrigger })
            if (transaction?.status === 'success') {
                setFlowBuy((f) => ({
                    ...f,
                    process: 'checkoutSuccess',
                    isVisibleModal: true,
                    txHash: transaction?.tx_hash
                }))
            } else {
                showBuyError(paymentUnsuccessWording())
            }
        } catch (error) {
            showBuyError(isTransactionPendingError(error) ? pendingWording() : paymentUnsuccessWording())
        }
    }

    const openCheckoutModal = (detail: INFTCardProps['detail'], collectionName: string) => {
        if (isLoggedIn) {
            setCurrentFlow('buynow')
            setFlowBuy((f) => {
                return { ...f, process: 'checkout', nftDetail: detail, collectionName: collectionName, isVisibleModal: true }
            })
        } else {
            toggleSelectWalletModal()
        }
    }


    // reset initial state and close modal
    const resetInitialStateBuyFlow = () => {
        if (currentFlow === 'buynow') {
            setFlowBuy({
                ...flowBuy,
                process: 'checkout',
                isVisibleModal: false,
                nftDetail: undefined
            })
        }
    }

    const submitCheckoutModal = async () => {
        if (isLoggedIn) {
            if (isWeb3Wallet) {
                try {
                    // Noted : Open Loading modal
                    setFlowBuy((f) => {
                        return { ...f, process: 'loading', isVisibleModal: true }
                    })

                    const getSignature = await signatureTrigger({ listing_id: flowBuy?.nftDetail?.listId }).catch(() => {
                        throw new Error(`can't get signature`)
                    })
                    if (getSignature?.payload) {
                        const sigNaturePayload = JSON.parse(getSignature?.payload)

                        const buyPayload = {
                            ...sigNaturePayload,
                            price: (sigNaturePayload?.price).toLocaleString('fullwide', { useGrouping: false })
                        } as IBuyProps['buyMessage']

                        // return error if token address not found
                        if (!sigNaturePayload?.kap20TokenAddress) {
                            throw new Error('token address not found')
                        }

                        const transferRouterSpender = await getTransferRouterSpender()

                        const getAllowance = await onRequestGetMultiCurrencyAllowance({
                            owner: walletAddress,
                            spender: transferRouterSpender,
                            tokenAddress: sigNaturePayload?.kap20TokenAddress
                        })

                        if (
                            +getAllowance === 0 ||
                            Number(flowBuy?.nftDetail?.price?.total) * flowBuy?.nftDetail?.listRemain > +getAllowance
                        ) {
                            // Noted : an approval prompt the wallet never answers hangs here,
                            // before the trade below is even attempted.
                            const resApproveAllowance = await withTimeout(
                                onRequestSetMultiCurrencyApproveAllowance({
                                    owner: walletAddress,
                                    spender: transferRouterSpender,
                                    tokenAddress: sigNaturePayload?.kap20TokenAddress
                                })
                            )

                            if (
                                +resApproveAllowance === 0 ||
                                Number(flowBuy?.nftDetail?.price?.total) * flowBuy?.nftDetail?.listRemain > +resApproveAllowance
                            ) {
                                throw new Error('allowance not enough')
                            }
                        }

                        const payloadOnCallBuy: IBuyProps = {
                            buyMessage: {
                                owner: `${buyPayload?.owner}`,
                                nftType: `${buyPayload?.nftType}`,
                                nftTokenAddress: `${buyPayload?.nftTokenAddress}`,
                                nftTokenId: `${buyPayload?.nftTokenId}`,
                                amount: `${buyPayload?.amount}`,
                                kap20TokenAddress: `${buyPayload?.kap20TokenAddress}`,
                                price: `${buyPayload?.price}`,
                                startTime: `${buyPayload?.startTime}`,
                                endTime: `${buyPayload?.endTime}`
                            },
                            signature: getSignature?.signature,
                            buyAmount: String(flowBuy?.nftDetail?.listRemain) || '1', //Note case 1155 only
                            isV2: Number(getSignature?.market_version) === 2
                        }

                        const buyFn =
                            flowBuy?.payWithNative && !!env.NFT_SPACEPORT_GATEWAY
                                ? onRequestBuyNative
                                : onRequestBuy
                        // Noted : a wallet that takes the request and then goes quiet
                        // never settles this promise, and the polling below is only
                        // reached once it does. The timeout is re-thrown as itself so
                        // the handler can tell "still in flight" from "it failed".
                        const buyRes = await withTimeout(buyFn(payloadOnCallBuy)).catch((error: unknown) => {
                            if (isTransactionPendingError(error)) throw error
                            throw new Error('contract trade error')
                        })
                        if (buyRes?.hash) {
                            await settleBuyTransaction(buyRes.hash)
                        }
                    }
                } catch (error: any) {
                    if (isTransactionPendingError(error)) {
                        showBuyError(pendingWording())
                        return
                    }
                    switch (error?.message) {
                        case `can't get signature`:
                            setFlowBuy((f) => ({
                                ...f,
                                process: 'error',
                                errorMessage: {
                                    title: t('secondary:ERROR_TITLE_PAYMENT_UNSUCCESS'),
                                    message: t('secondary:ERROR_MESSAGE_PAYMENT_UNSUCCESS')
                                },
                                isVisibleModal: true
                            }))
                            break
                        case 'allowance not enough':
                            setFlowBuy((f) => ({
                                ...f,
                                process: 'error',
                                errorMessage: {
                                    title: t('secondary:ERROR_TITLE_OCCURRED'),
                                    message: t('secondary:ERROR_MESSAGE_OCCURRED')
                                },
                                isVisibleModal: true
                            }))
                            break
                        case 'contract trade error':
                            setFlowBuy((f) => ({
                                ...f,
                                process: 'error',
                                errorMessage: {
                                    title: t('secondary:ERROR_TITLE_PAYMENT_UNSUCCESS'),
                                    message: t('secondary:ERROR_MESSAGE_PAYMENT_UNSUCCESS')
                                },
                                isVisibleModal: true
                            }))
                            break
                        default:
                            setFlowBuy((f) => ({
                                ...f,
                                process: 'error',
                                errorMessage: {
                                    title: t('secondary:ERROR_TITLE_OCCURRED'),
                                    message: t('secondary:ERROR_MESSAGE_OCCURRED')
                                },
                                isVisibleModal: true
                            }))
                            break
                    }
                }
            }
        } else {
            toggleSelectWalletModal()
        }
    }


    const setPayWithNative = (payWithNative: boolean) => {
        setFlowBuy((f) => ({ ...f, payWithNative }))
    }

    return {
        flowBuy,
        openCheckoutModal,
        resetInitialStateBuyFlow,
        submitCheckoutModal,
        setPayWithNative
    }
}

export default useBuy

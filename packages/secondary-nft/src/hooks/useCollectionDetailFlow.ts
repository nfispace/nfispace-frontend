import useTranslation from 'next-translate/useTranslation'
import { useRouter } from 'next/router'
import { Dispatch, SetStateAction, useState } from 'react'
import { useSelector } from 'react-redux'
import type { KeyedMutator } from 'swr'

import { INFTCardProps } from '@marketplace/secondary-nft-uikit/src/components/organisms/NFTCard'

import { isTransactionPendingError, waitForTransaction, withTimeout } from '@helpers/transaction-helper'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import {
    CurrencyApiResponseCurrency,
    NftApiAPIGetNFTsResponse,
    NftApiAPIGetNftCountResponse
} from '@services/secondary/data-contracts'
import { getTransferRouterSpender } from '@utils/get-login-info'
import { env } from '@lib/env'

import { IBuyProps, useBuyContract } from './contract/buy/useBuyContract'
import { useNativeBuyContract } from './contract/buy/useNativeBuyContract'
import { IFailedNfts } from './contract/buy/types'
import { buildTradeItems } from './contract/buy/marketplaceResolver'
import { useGatewayBatchContract } from './contract/buy/useGatewayBatchContract'
import {
    useGetMultiCurrencyAllowanceContract,
    useSetMultiCurrencyApproveContract
} from './contract/multi-currency/useMultiCurrencyContract'
import { IListingBuyRequest } from './swr-api/listingApi'
import { useGetSignature, useGetSignatureList } from './swr-api/signatureApi'
import { useGetTransaction } from './swr-api/transactionApi'
import useConnectWallet from './useConnectWallet'
import useEstimateMultiCurrency from './useEstimateMultiCurrency'
import useGetUserMultiCurrencyBalance from './useGetUserMultiCurrencyBalance'
import { useIsWeb3Wallet } from './useIsWeb3Wallet'

export type TUseCollectionDetailFlow = 'flowBuy' | 'flowSweepFloor'

interface IUseBuyNftProps {
    currentFlow: TUseCollectionDetailFlow
    setCurrentFlow: Dispatch<SetStateAction<TUseCollectionDetailFlow>>
    currencyListData: CurrencyApiResponseCurrency[]
    nftTrigger: KeyedMutator<NftApiAPIGetNFTsResponse>
    // The "N results" line is its own request now, on its own SWR key, so
    // revalidating the grid no longer revalidates the number. Buying or
    // sweeping removes a listing, which changes how many rows match under
    // status=list or a price bound -- leaving the count stale beside a grid
    // that just changed.
    countTrigger: KeyedMutator<NftApiAPIGetNftCountResponse>
    resetSweepFloorFooter: () => void
}

interface IFlowSweepFloorState {
    process: 'summary' | 'loading' | 'error' | 'success'
    isVisibleModal?: boolean
    nfts: NftApiAPIGetNFTsResponse['nfts']
    txHash?: string
    failedNfts?: IFailedNfts[]
    /** Pay with the native token via SpacePortNativeRouter (wrapped-native-priced sweep only) */
    payWithNative?: boolean
    errorMessage?: {
        title: string
        message: string
    }
}

interface IFlowBuyState {
    process: 'checkout' | 'loading' | 'blockConfirmation' | 'checkoutSuccessful' | 'error'
    isVisibleModal?: boolean
    payload?: IListingBuyRequest
    errorMessage?: {
        title: string
        message: string
    }
    nftDetail: INFTCardProps['detail']
    txHash?: string
    /** Pay with the native token via SpacePortNativeRouter (wrapped-native-priced listing only) */
    payWithNative?: boolean
}

interface IUseSweepFloorProps {
    currentFlow: TUseCollectionDetailFlow
    setCurrentFlow: Dispatch<SetStateAction<TUseCollectionDetailFlow>>
    nftTrigger: KeyedMutator<NftApiAPIGetNFTsResponse>
    // The "N results" line is its own request now, on its own SWR key, so
    // revalidating the grid no longer revalidates the number. Buying or
    // sweeping removes a listing, which changes how many rows match under
    // status=list or a price bound -- leaving the count stale beside a grid
    // that just changed.
    countTrigger: KeyedMutator<NftApiAPIGetNftCountResponse>
    resetSweepFloorFooter: () => void
}

export const useBuyNft = (props: IUseBuyNftProps) => {
    const { currentFlow, setCurrentFlow, currencyListData, nftTrigger, countTrigger, resetSweepFloorFooter } = props
    const { t } = useTranslation()
    const { signatureTrigger } = useGetSignature()
    const { onRequest: onRequestBuy } = useBuyContract()
    const { onRequest: onRequestBuyNative } = useNativeBuyContract()
    const { onRequest: onRequestGetMultiCurrencyAllowance } = useGetMultiCurrencyAllowanceContract()
    const { onRequest: onRequestSetMultiCurrencyApproveAllowance } = useSetMultiCurrencyApproveContract()
    const { isLoggedIn, walletAddress } = useSelector(appSelectorAuthenicationData)
    const { getTransactionTrigger } = useGetTransaction()
    const { mutateMultiCurrencyUserBalance } = useGetUserMultiCurrencyBalance()
    const { toggleSelectWalletModal } = useConnectWallet()
    const router = useRouter()
    const isWeb3Wallet = useIsWeb3Wallet()

    const initialFlowBuyState: IFlowBuyState = {
        process: 'checkout',
        isVisibleModal: false,
        errorMessage: {
            title: t('secondary:ERROR_TITLE_OCCURRED'),
            message: t('secondary:ERROR_MESSAGE_OCCURRED')
        },
        nftDetail: undefined
    }

    const [flowBuy, setFlowBuy] = useState<IFlowBuyState>(initialFlowBuyState)

    // Noted : an order that left our hands but never came back is not a cancelled
    // order -- it may still be on chain, so it is not reported as one.
    const pendingWording = () => ({
        title: t('secondary:ERROR_TITLE_TRANSACTION_PENDING'),
        message: t('secondary:ERROR_MESSAGE_TRANSACTION_PENDING')
    })

    const paymentUnsuccessWording = () => ({
        title: t('secondary:ERROR_TITLE_PAYMENT_UNSUCCESS'),
        message: t('secondary:ERROR_MESSAGE_PAYMENT_UNSUCCESS')
    })

    const showBuyError = (errorMessage: { title: string; message: string }) => {
        setFlowBuy((f) => ({ ...f, process: 'error', isVisibleModal: true, errorMessage }))
    }

    // Noted : replaces a bare setInterval that had no deadline -- a transaction that
    // never settled left the loading modal spinning with no way out but a reload.
    const settleBuyTransaction = async (txHash: string) => {
        try {
            const transaction = await waitForTransaction({ txHash, fetchStatus: getTransactionTrigger })
            if (transaction?.status === 'success') {
                setFlowBuy((f) => ({
                    ...f,
                    process: 'checkoutSuccessful',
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

    const resetToInitialFlowBuyState = () => {
        if (currentFlow === 'flowBuy') {
            setFlowBuy(initialFlowBuyState)
            nftTrigger()
            countTrigger()
            resetSweepFloorFooter()
        }
    }

    const handleClickNftCard = (detail: INFTCardProps['detail']) => {
        if (isLoggedIn) {
            const token = currencyListData?.find((currency) => {
                return currency?.symbol === detail?.price?.currency
            })
            if (token?.contract_address && token?.symbol) {
                mutateMultiCurrencyUserBalance([
                    {
                        contract_address: token?.contract_address,
                        symbol: token?.symbol
                    }
                ])
            } else {
                mutateMultiCurrencyUserBalance()
            }

            setCurrentFlow('flowBuy')
            setFlowBuy((f) => {
                return { ...f, process: 'checkout', nftDetail: detail, isVisibleModal: true, payWithNative: false }
            })
        } else {
            toggleSelectWalletModal()
        }
    }

    const handleCloseCheckout = () => {
        setFlowBuy((f) => {
            return { ...f, process: 'checkout', isVisibleModal: false }
        })
    }

    const handleBuyNftWeb3Wallet = async () => {
        try {
            setFlowBuy((f) => {
                return { ...f, process: 'loading', isVisibleModal: true }
            })

            const getSignature = await signatureTrigger({ listing_id: flowBuy?.nftDetail?.listId }).catch(() => {
                throw new Error(`can't get signature`)
            })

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

            if (+getAllowance === 0 || +flowBuy?.nftDetail?.price?.total > +getAllowance) {
                // Noted : an approval prompt the wallet never answers hangs here,
                // before the trade below is even attempted.
                const setAllowance = await withTimeout(
                    onRequestSetMultiCurrencyApproveAllowance({
                        owner: walletAddress,
                        spender: transferRouterSpender,
                        tokenAddress: sigNaturePayload?.kap20TokenAddress
                    })
                )

                if (+setAllowance === 0 || +flowBuy?.nftDetail?.price?.total > +setAllowance) {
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
                isV2: Number(flowBuy?.nftDetail?.marketVersion) === 2
            }

            const buyFn = flowBuy?.payWithNative && !!env.NFT_SPACEPORT_GATEWAY ? onRequestBuyNative : onRequestBuy
            // Noted : a wallet that takes the request and then goes quiet never settles
            // this promise, and the polling below is only reached once it does.
            const buyRes = await withTimeout(buyFn(payloadOnCallBuy)).catch((error: unknown) => {
                if (isTransactionPendingError(error)) throw error
                throw new Error('contract trade error')
            })

            // Note : call api ​/activity​/bid-list
            if (buyRes?.hash) {
                await settleBuyTransaction(buyRes.hash)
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

    const handleClickCheckoutPrimaryButton = () => {
        if (isLoggedIn) {
            if (isWeb3Wallet) {
                handleBuyNftWeb3Wallet()
            }
        } else {
            toggleSelectWalletModal()
        }
    }

    const handleCloseSomethingWentWrongModal = () => {
        resetToInitialFlowBuyState()
    }

    const handleClickCheckoutSuccessPrimaryButton = () => {
        setFlowBuy((f) => ({ ...f, process: 'checkoutSuccessful', isVisibleModal: false }))
        router.replace(`/profile/${walletAddress}`)
    }

    const handleOnCloseCheckoutSuccess = () => {
        resetToInitialFlowBuyState()
    }

    return {
        flowBuy,
        setFlowBuy,
        nftTrigger,
        handleClickNftCard,
        handleCloseCheckout,
        handleClickCheckoutPrimaryButton,
        handleCloseSomethingWentWrongModal,
        handleClickCheckoutSuccessPrimaryButton,
        handleOnCloseCheckoutSuccess
    }
}

export const useSweepFloor = (props: IUseSweepFloorProps) => {
    const { currentFlow, setCurrentFlow, nftTrigger, countTrigger, resetSweepFloorFooter } = props
    const { isLoggedIn, walletAddress } = useSelector(appSelectorAuthenicationData)
    const { toggleSelectWalletModal } = useConnectWallet()
    const { convertCurrencyToUSD } = useEstimateMultiCurrency()
    const { mutateMultiCurrencyUserBalance } = useGetUserMultiCurrencyBalance()
    const { t } = useTranslation()

    const isWeb3Wallet = useIsWeb3Wallet()
    const { onRequest: onRequestGateway } = useGatewayBatchContract()
    const { signaturesTrigger } = useGetSignatureList()
    const { onRequest: onRequestGetMultiCurrencyAllowance } = useGetMultiCurrencyAllowanceContract()
    const { onRequest: onRequestSetMultiCurrencyApproveAllowance } = useSetMultiCurrencyApproveContract()

    const initialFlowSweepFloorState: IFlowSweepFloorState = {
        process: 'summary',
        isVisibleModal: false,
        nfts: undefined,
        txHash: ''
    }

    const [flowSweepFloor, setFlowSweepFloor] = useState<IFlowSweepFloorState>(initialFlowSweepFloorState)

    const closeErrorModal = () => {
        resetToInitialFlowSweepFloorState()
    }

    const openSweepFloorSummaryModal = (nfts: NftApiAPIGetNFTsResponse['nfts']) => {
        if (isLoggedIn) {
            setCurrentFlow('flowSweepFloor')
            mutateMultiCurrencyUserBalance()
            const nftsWithUsd = nfts?.map((nft) => {
                const usd = +convertCurrencyToUSD(nft?.price?.price, nft?.price?.price_currency)
                return {
                    ...nft,
                    price: { ...nft?.price, usd }
                }
            })
            setFlowSweepFloor((f) => {
                return { ...f, process: 'summary', isVisibleModal: true, nfts: nftsWithUsd }
            })
        } else {
            toggleSelectWalletModal()
        }
    }

    const closeSweepFloorSuccessModal = async () => {
        resetToInitialFlowSweepFloorState()
    }

    const resetToInitialFlowSweepFloorState = () => {
        if (currentFlow === 'flowSweepFloor') {
            setFlowSweepFloor(initialFlowSweepFloorState)
            nftTrigger()
            countTrigger()
            resetSweepFloorFooter()
        }
    }

    const setError = () => {
        setFlowSweepFloor((f) => {
            return {
                ...f,
                process: 'error',
                errorMessage: {
                    title: t('secondary:ERROR_SOMETHING_WRONG'),
                    message: t('secondary:ERROR_OCCURRED')
                },
                isVisibleModal: true
            }
        })
    }

    // Noted : an order that left our hands but never came back is not a cancelled
    // order -- it may still be on chain, so it is not reported as one.
    const setPendingSweep = () => {
        setFlowSweepFloor((f) => ({
            ...f,
            process: 'error',
            isVisibleModal: true,
            errorMessage: {
                title: t('secondary:ERROR_TITLE_TRANSACTION_PENDING'),
                message: t('secondary:ERROR_MESSAGE_TRANSACTION_PENDING')
            }
        }))
    }

    const closeSweepOnUnsettled = (error: unknown) => {
        if (isTransactionPendingError(error)) setPendingSweep()
        else setError()
    }

    const closeSweepFloorSummaryModal = () => {
        setFlowSweepFloor((f) => {
            return { ...f, process: 'summary', isVisibleModal: false }
        })
    }

    const submitSweepSummaryModal = async (listing_ids: string[], total: number) => {
        if (isLoggedIn) {
            if (isWeb3Wallet) {
                try {
                    setFlowSweepFloor((f) => {
                        return { ...f, process: 'loading', isVisibleModal: true }
                    })

                    const signaturesResponse = await signaturesTrigger({ listing_id: listing_ids })

                    const items = buildTradeItems(signaturesResponse?.items ?? [], flowSweepFloor?.payWithNative ?? false)

                    if (!flowSweepFloor?.payWithNative) {
                        const transferRouterSpender = await getTransferRouterSpender()

                        const getAllowance = await onRequestGetMultiCurrencyAllowance({
                            owner: walletAddress,
                            spender: transferRouterSpender,
                            tokenAddress: items[0]?.message?.kap20TokenAddress
                        })

                        if (+getAllowance === 0 || total > +getAllowance) {
                            // Noted : an approval prompt the wallet never answers hangs here,
                            // before the trade below is even attempted.
                            const resApproveAllowance = await withTimeout(
                                onRequestSetMultiCurrencyApproveAllowance({
                                    owner: walletAddress,
                                    spender: transferRouterSpender,
                                    tokenAddress: items[0]?.message?.kap20TokenAddress
                                })
                            )

                            if (+resApproveAllowance === 0 || total > +resApproveAllowance) {
                                throw new Error('allowance not enough')
                            }
                        }
                    }

                    // Noted : a wallet that takes the request and then goes quiet never
                    // settles this promise, which used to strand the loading modal.
                    const sweepFloorRes = await withTimeout(
                        onRequestGateway({
                            items,
                            payWithNative: flowSweepFloor?.payWithNative ?? false
                        })
                    ).catch((error: unknown) => {
                        if (isTransactionPendingError(error)) throw error
                        throw new Error('contract batch trade error')
                    })

                    if (sweepFloorRes?.hash) {
                        setFlowSweepFloor((f) => {
                            return {
                                ...f,
                                process: 'success',
                                isVisibleModal: true,
                                txHash: sweepFloorRes?.hash,
                                failedNfts: sweepFloorRes.failedNfts
                            }
                        })
                    }
                } catch (error: any) {
                    closeSweepOnUnsettled(error)
                }
            }
        } else {
            toggleSelectWalletModal()
        }
    }

    const setSweepPayWithNative = (payWithNative: boolean) => {
        setFlowSweepFloor((f) => ({ ...f, payWithNative }))
    }

    return {
        flowSweepFloor,
        openSweepFloorSummaryModal,
        setError,
        closeSweepFloorSummaryModal,
        submitSweepSummaryModal,
        closeSweepFloorSuccessModal,
        closeErrorModal,
        setSweepPayWithNative
    }
}

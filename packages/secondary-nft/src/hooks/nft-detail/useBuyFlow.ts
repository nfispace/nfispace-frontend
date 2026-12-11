import { useEffect } from 'react'
import { useSelector } from 'react-redux'

import { isTransactionPendingError, withTimeout } from '@helpers/transaction-helper'
import { IBuyProps, useBuyContract } from '@hooks/contract/buy/useBuyContract'
import { useNativeBuyContract } from '@hooks/contract/buy/useNativeBuyContract'
import {
    useGetMultiCurrencyAllowanceContract,
    useSetMultiCurrencyApproveContract
} from '@hooks/contract/multi-currency/useMultiCurrencyContract'
import { IListingBuyRequest } from '@hooks/swr-api/listingApi'
import { useGetSignature } from '@hooks/swr-api/signatureApi'
import { useIsWeb3Wallet } from '@hooks/useIsWeb3Wallet'
import { IUseBuyNftProps, useBuyNft } from '@hooks/useNftFlow'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { getTransferRouterSpender } from '@utils/get-login-info'
import { ListingServiceListingResponse } from '@services/secondary/data-contracts'

import { IFlowErrorMessage, INftFlowParams, isSameAddress, parseTradeMessage } from './nftDetailHelpers'
import { CheckoutListing } from './useCheckoutListing'
import { useTransactionFeedback } from './useTransactionFeedback'

const ALLOWANCE_NOT_ENOUGH = 'allowance not enough'
const SIGNATURE_FAILED = `can't get signature`
const CONTRACT_TRADE_FAILED = 'contract trade error'

interface IUseBuyFlowParams extends INftFlowParams {
    checkout: CheckoutListing
    defaultListing?: ListingServiceListingResponse
    getCurrencyContract: (idOrSymbol: string) => string
    refreshTokenBalances: () => void
    refetchNativeBalance: () => void
}

export const useBuyFlow = ({
    nftDetail,
    refreshData,
    setCurrentFlow,
    checkout,
    defaultListing,
    getCurrencyContract,
    refreshTokenBalances,
    refetchNativeBalance
}: IUseBuyFlowParams) => {
    const { walletAddress, loginType } = useSelector(appSelectorAuthenicationData)
    const isWeb3Wallet = useIsWeb3Wallet()
    const { flowBuy, setFlowBuy } = useBuyNft()
    const { onRequest: onRequestGetAllowance } = useGetMultiCurrencyAllowanceContract()
    const { onRequest: onRequestSetApproveAllowance } = useSetMultiCurrencyApproveContract()
    const { onRequest: onRequestBuy } = useBuyContract()
    const { onRequest: onRequestBuyNative } = useNativeBuyContract()
    const { signatureTrigger } = useGetSignature()
    const { occurredWording, paymentUnsuccessWording, unsettledWording, settleTransaction } = useTransactionFeedback()
    const { currentListingForBuy, setCurrentListingForBuy, buyQuantity } = checkout

    // Connecting the wallet after the first fetch can leave checkout pointing at our own listing.
    useEffect(() => {
        const isOwnListingSelected = isSameAddress(currentListingForBuy?.from, walletAddress)
        const isDefaultBuyable = !isSameAddress(defaultListing?.from, walletAddress)

        if (!walletAddress || !isOwnListingSelected || !isDefaultBuyable) return

        setCurrentListingForBuy({ ...defaultListing, remain: 1 })
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [walletAddress, defaultListing])

    const closeModal = (process: IUseBuyNftProps['process']) => {
        setFlowBuy((f) => ({ ...f, process, isVisibleModal: false }))
    }

    const showError = (errorMessage: IFlowErrorMessage) => {
        setFlowBuy((f) => ({ ...f, process: 'error', isVisibleModal: true, errorMessage }))
    }

    const setPayWithNative = (payWithNative: boolean) => {
        setFlowBuy((f) => ({ ...f, payWithNative }))
    }

    const openCheckoutFor = (listing: ListingServiceListingResponse) => {
        refreshTokenBalances()
        refetchNativeBalance()
        setCurrentListingForBuy(listing)
        setFlowBuy((f) => ({ ...f, payWithNative: false, process: 'checkout', isVisibleModal: true }))
        setCurrentFlow('flowBuy')
    }

    /**
     * Buy Now on the summary card. Resets to the cheapest buyable listing in case a row-level Buy
     * left checkout pointing elsewhere, but keeps the quantity from the page stepper.
     */
    const openCheckout = () => {
        openCheckoutFor({
            ...defaultListing,
            remain: Math.min(buyQuantity || 1, defaultListing?.remain || 1)
        })
    }

    const buyErrorWording = (error: unknown): IFlowErrorMessage => {
        if (isTransactionPendingError(error)) {
            return unsettledWording(error, paymentUnsuccessWording)
        }
        switch ((error as { message?: string })?.message) {
            case SIGNATURE_FAILED:
            case CONTRACT_TRADE_FAILED:
                return paymentUnsuccessWording()
            case ALLOWANCE_NOT_ENOUGH:
            default:
                return occurredWording()
        }
    }

    const buy = async () => {
        try {
            const currencyContract = getCurrencyContract(currentListingForBuy?.currency)
            const payload: IListingBuyRequest = {
                wallet_type: loginType?.toLowerCase(),
                list_id: currentListingForBuy?.id,
                quantity: currentListingForBuy?.remain || 1
            }

            setFlowBuy((f) => ({ ...f, payload, process: 'loading', isVisibleModal: true }))

            const spender = await getTransferRouterSpender()
            const allowance = await onRequestGetAllowance({ tokenAddress: currencyContract, owner: walletAddress, spender })
            const totalPrice = currentListingForBuy?.remain * currentListingForBuy?.price

            if (+allowance === 0 || totalPrice > +allowance) {
                const approvedAmount = (await withTimeout(
                    onRequestSetApproveAllowance({ tokenAddress: currencyContract, owner: walletAddress, spender })
                )) as number
                if (totalPrice > +approvedAmount) {
                    throw new Error(ALLOWANCE_NOT_ENOUGH)
                }
            }

            const signature = await signatureTrigger({ listing_id: currentListingForBuy?.id }).catch(() => {
                throw new Error(SIGNATURE_FAILED)
            })
            if (!signature?.payload) return

            const buyRequest: IBuyProps = {
                buyMessage: parseTradeMessage(signature.payload),
                signature: signature?.signature,
                // ERC-721 always trades a single token; ERC-1155 buys the selected quantity
                buyAmount: nftDetail?.detail?.token_standard === 'kap721' ? `1` : currentListingForBuy?.remain?.toString(),
                isV2: Number(currentListingForBuy?.market_version) === 2
            }

            const buyContract = flowBuy?.payWithNative ? onRequestBuyNative : onRequestBuy
            // A wallet that accepts the request and then goes quiet never settles this promise. The
            // timeout is re-thrown as is so the catch below can tell "still in flight" from "failed".
            const buyResponse = await withTimeout(buyContract(buyRequest)).catch((error: unknown) => {
                if (isTransactionPendingError(error)) throw error
                throw new Error(CONTRACT_TRADE_FAILED)
            })

            if (buyResponse?.hash) {
                setFlowBuy((f) => ({ ...f, txHash: buyResponse?.hash }))
                await settleTransaction(buyResponse.hash, {
                    onSuccess: async () => {
                        await refreshData()
                        setFlowBuy((f) => ({
                            ...f,
                            process: 'checkoutSuccessful',
                            isVisibleModal: true,
                            txHash: buyResponse?.hash
                        }))
                    },
                    onFailure: showError,
                    failureWording: paymentUnsuccessWording
                })
            }
        } catch (error) {
            showError(buyErrorWording(error))
        }
    }

    const buyIfWeb3Wallet = () => {
        if (isWeb3Wallet) {
            buy()
        }
    }

    return { flowBuy, currentListingForBuy, openCheckout, openCheckoutFor, setPayWithNative, buyIfWeb3Wallet, closeModal }
}

export type BuyFlow = ReturnType<typeof useBuyFlow>

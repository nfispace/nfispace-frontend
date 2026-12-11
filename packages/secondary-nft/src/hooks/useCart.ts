import useTranslation from 'next-translate/useTranslation'
import { useRouter } from 'next/router'
import { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'

import { ICartsItemProps } from '@marketplace/secondary-nft-uikit/src/components/molecules/CartItem'
import { CurrencyType } from '@marketplace/secondary-nft-uikit/src/components/organisms/NFTCard'

import { isTransactionPendingError, withTimeout } from '@helpers/transaction-helper'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { appSelectorMultiCurrencyEstimatePrice } from '@redux/slice/price/multiCurrencyEstimatePriceSlice'
import { appSelectorMultiCurrencyAddress } from '@redux/slice/token-address/multiCurrencyAddressSlice'
import { getTransferRouterSpender } from '@utils/get-login-info'

import { IFailedNfts } from './contract/buy/types'
import { buildTradeItems } from './contract/buy/marketplaceResolver'
import { useGatewayBatchContract } from './contract/buy/useGatewayBatchContract'
import {
    useGetMultiCurrencyAllowanceContract,
    useSetMultiCurrencyApproveContract
} from './contract/multi-currency/useMultiCurrencyContract'
import { useGetListingCartItems } from './swr-api/listingApi'
import { useGetSignatureList } from './swr-api/signatureApi'
import useAddToast from './useAddToast'
import useConnectWallet from './useConnectWallet'
import useEstimateMultiCurrency from './useEstimateMultiCurrency'
import useGetUserMultiCurrencyBalance from './useGetUserMultiCurrencyBalance'
import { useIsWeb3Wallet } from './useIsWeb3Wallet'

type ICartData = {
    [walletAddress: string]: {
        nfts: {
            listingId: string
            tokenId: string
            contractAddress: string
        }[]
        currency: string
    }
}

interface IFlowCartState {
    process: 'summary' | 'loading' | 'error' | 'success'
    isVisibleModal?: boolean
    nfts: {
        items: ICartsItemProps[]
        price: {
            total: number
            usd: string
            currency: string
        }
    }
    txHash?: string
    failedNfts?: IFailedNfts[]
    /** Pay with the native token via SpacePortNativeRouter (wrapped-native-priced cart only) */
    payWithNative?: boolean
    errorMessage?: {
        title: string
        message: string
    }
    errorCallback?: () => void
}

// use useCartContext instead of this in components to sync data
const useCart = () => {
    const { t } = useTranslation()
    const addToast = useAddToast()

    const MAXIMUM_ITEMS_CART = 20

    const [cartData, setCartData] = useState<ICartData>({})

    const { convertCurrencyToUSD } = useEstimateMultiCurrency()

    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const { isLoggedIn } = useSelector(appSelectorAuthenicationData)
    const isWeb3Wallet = useIsWeb3Wallet()
    const { toggleSelectWalletModal } = useConnectWallet()
    const { signaturesTrigger } = useGetSignatureList()
    const { mutateMultiCurrencyUserBalance } = useGetUserMultiCurrencyBalance()
    const { multiCurrencyAddress } = useSelector(appSelectorMultiCurrencyAddress)
    const { onRequest: onRequestGateway } = useGatewayBatchContract()

    const setPayWithNative = (payWithNative: boolean) => {
        setFlowCart((f) => ({ ...f, payWithNative }))
    }
    const multiCurrency = useSelector(appSelectorMultiCurrencyEstimatePrice)

    const { onRequest: onRequestGetMultiCurrencyAllowance } = useGetMultiCurrencyAllowanceContract()
    const { onRequest: onRequestSetMultiCurrencyApproveAllowance } = useSetMultiCurrencyApproveContract()

    const router = useRouter()

    const initialFlowCartState: IFlowCartState = {
        nfts: {
            items: [],
            price: {
                currency: '',
                total: 0,
                usd: '0'
            }
        },
        process: 'summary',
        isVisibleModal: false,
        errorCallback: () => {}
    }

    const [flowCart, setFlowCart] = useState<IFlowCartState>(initialFlowCartState)

    const resetToInitialFlowCartState = () => {
        setFlowCart(initialFlowCartState)
    }

    const {
        data: listingCartItems,
        error: errorListingCartItems,
        mutate: mutateListingCartItems
    } = useGetListingCartItems({
        listIds: cartData?.[walletAddress]?.nfts?.map((nft) => nft?.listingId) || []
    })

    const cartItems: ICartsItemProps[] = useMemo(() => {
        const filteredListingCartItems = listingCartItems?.filter?.((item) => item?.can_buy)
        const mappedListingCartItems: ICartsItemProps[] = filteredListingCartItems?.map((item) => {
            return {
                listingId: item?.id,
                collectionName: item?.collection_name,
                name: item?.nft_name,
                nftPrice: {
                    currency: item?.currency as CurrencyType,
                    price: item?.price
                },
                src: item?.nft_image,
                tokenId: item?.token_id,
                collectionAddress: item?.contract_address,
                nftId: item?.nft_id
            }
        })
        return mappedListingCartItems || []
    }, [listingCartItems])

    const cartCurrency = useMemo(() => {
        return cartData?.[walletAddress]?.currency?.toUpperCase() || ''
    }, [cartData, walletAddress])

    const totalPriceCartItems: {
        total: number
        usd: string
    } = useMemo(() => {
        if (!cartItems || cartItems?.length === 0) {
            return { total: 0, usd: '0' }
        }
        const onlyPrice = cartItems?.map((item) => item?.nftPrice?.price)
        const totalPrice = +onlyPrice
            ?.reduce?.((a, c) => {
                return a + c
            })
            .toFixed(2)
        const usd = convertCurrencyToUSD(totalPrice, cartCurrency) || '0'

        return {
            total: totalPrice,
            usd
        }
    }, [cartItems, cartCurrency, multiCurrency])

    const closeCartModal = () => {
        setFlowCart((f) => {
            return { ...f, process: 'summary', isVisibleModal: false }
        })
    }

    const setError = () => {
        setFlowCart((f) => {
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

    // Noted : an order that left our hands but never came back is not a failure --
    // it may still be on chain, so it is not reported as one.
    const setPending = () => {
        setFlowCart((f) => {
            return {
                ...f,
                process: 'error',
                errorMessage: {
                    title: t('secondary:ERROR_TITLE_TRANSACTION_PENDING'),
                    message: t('secondary:ERROR_MESSAGE_TRANSACTION_PENDING')
                },
                isVisibleModal: true
            }
        })
    }

    const closeOnUnsettled = (error: unknown) => {
        if (isTransactionPendingError(error)) setPending()
        else setError()
    }

    const submitCartModal = async (listing_ids: string[], total: number) => {
        if (isLoggedIn) {
            if (isWeb3Wallet) {
                try {
                    setFlowCart((f) => {
                        return { ...f, process: 'loading', isVisibleModal: true }
                    })
                    const signaturesResponse = await signaturesTrigger({ listing_id: listing_ids })
                    const items = buildTradeItems(signaturesResponse?.items ?? [], flowCart?.payWithNative ?? false)

                    if (!flowCart?.payWithNative) {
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
                    const cartRes = await withTimeout(
                        onRequestGateway({
                            items,
                            payWithNative: flowCart?.payWithNative ?? false
                        })
                    ).catch((error: unknown) => {
                        if (isTransactionPendingError(error)) throw error
                        throw new Error('contract batch trade error')
                    })

                    if (cartRes?.hash) {
                        setFlowCart((f) => {
                            return {
                                ...f,
                                process: 'success',
                                isVisibleModal: true,
                                txHash: cartRes?.hash,
                                failedNfts: cartRes?.failedNfts
                            }
                        })
                    }
                } catch (error: any) {
                    closeOnUnsettled(error)
                }
            }
        }
    }

    const closeCartSuccessModal = async () => {
        resetToInitialFlowCartState()
    }

    const closeErrorModal = () => {
        flowCart?.errorCallback?.()
        setFlowCart((f) => {
            return { ...f, process: 'summary', isVisibleModal: false }
        })
        mutateListingCartItems()
    }

    const openCartModal = () => {
        if (isLoggedIn) {
            setFlowCart((f) => {
                return {
                    ...f,
                    process: 'summary',
                    isVisibleModal: !f?.isVisibleModal
                }
            })
            const contractAddress = multiCurrencyAddress?.[flowCart?.nfts?.price?.currency]
            mutateMultiCurrencyUserBalance([
                {
                    contract_address: contractAddress,
                    symbol: flowCart?.nfts?.price?.currency
                }
            ])
            mutateListingCartItems()
        } else {
            toggleSelectWalletModal()
        }
    }

    useEffect(() => {
        setFlowCart((f) => {
            return {
                ...f,
                nfts: {
                    items: cartItems,
                    price: {
                        currency: cartCurrency,
                        total: totalPriceCartItems?.total,
                        usd: totalPriceCartItems?.usd
                    }
                }
            }
        })
    }, [cartCurrency, totalPriceCartItems, cartItems])

    useEffect(() => {
        if (listingCartItems) {
            listingCartItems?.forEach((item) => {
                if (!item?.can_buy) {
                    removeItemFromCart({
                        contractAddress: item?.contract_address,
                        listingId: item?.id,
                        tokenId: item?.token_id,
                        walletAddress,
                        showToast: false
                    })
                }
            })
        }
    }, [listingCartItems])

    useEffect(() => {
        if (errorListingCartItems) {
            clearCart(walletAddress)
        }
    }, [errorListingCartItems])

    // Load initial data from localStorage
    useEffect(() => {
        const loadCartData = () => {
            const cartDataStr = localStorage.getItem('cartData')
            let cartDataParse: ICartData = cartDataStr ? JSON.parse(cartDataStr) : {}
            setCartData(cartDataParse)
        }

        loadCartData()

        // Add event listener for localStorage changes across components and tabs
        const handleStorageChange = (e: any) => {
            if (e.key === 'cartData') {
                try {
                    // Only update if value is not null (not deleted)
                    if (e.newValue) {
                        const newCartData = JSON.parse(e.newValue)
                        setCartData(newCartData)
                    } else {
                        // If data was cleared, reset to default
                        setCartData({})
                    }
                } catch (error) {
                    console.error('Failed to parse cart data from storage event:', error)
                }
            }
        }

        window.addEventListener('storage', handleStorageChange)

        return () => {
            window.removeEventListener('storage', handleStorageChange)
        }
    }, [])

    // Helper to sync cart data across all instances
    const syncCartData = (data: ICartData) => {
        localStorage.setItem('cartData', JSON.stringify(data))
        setCartData(data)

        /******** Don't need this since we use context ********/
        // Dispatch a custom event to notify other components in the same window
        // (storage event only triggers in other tabs/windows)
        // const event = new CustomEvent('cartDataUpdated', { detail: data })
        // window.dispatchEvent(event)
    }

    /******** Don't need this since we use context ********/
    // // Add event listener for same-window updates
    // useEffect(() => {
    //     const handleLocalUpdate = (e: any) => {
    //         setCartData(e.detail)
    //     }

    //     window.addEventListener('cartDataUpdated', handleLocalUpdate)

    //     return () => {
    //         window.removeEventListener('cartDataUpdated', handleLocalUpdate)
    //     }
    // }, [])

    const isNFTinCart = ({
        contractAddress,
        tokenId,
        walletAddress
    }: {
        contractAddress: string
        tokenId: string
        walletAddress: string
    }) => {
        if (typeof window !== 'undefined') {
            const cartDataStr = localStorage?.getItem('cartData')
            let cartDataParse: ICartData = cartDataStr ? JSON.parse(cartDataStr) : {}

            // Check if the wallet exists and if the listing is in the wallet's cart
            // The cart is cleared when its listings cannot be read, so nothing counts as in it
            return errorListingCartItems
                ? false
                : cartDataParse[walletAddress]?.nfts?.some(
                      (nft) =>
                          nft?.contractAddress?.toLowerCase() === contractAddress?.toLowerCase() &&
                          nft?.tokenId?.toLowerCase() === tokenId?.toLowerCase()
                  )
        }

        return false
    }

    const addItemToCart = ({
        contractAddress,
        tokenId,
        currency,
        walletAddress,
        listingId
    }: {
        contractAddress: string
        tokenId: string
        currency: string
        walletAddress: string
        listingId: string
    }) => {
        try {
            // Create a copy of the cart data
            let updatedCartData: ICartData = { ...cartData }

            // Initialize wallet's cart if it doesn't exist
            if (!updatedCartData[walletAddress]) {
                updatedCartData[walletAddress] = {
                    nfts: [],
                    currency
                }
            }

            const walletCart = updatedCartData[walletAddress]

            // Check if listingId already exists in the cart to avoid duplicates
            const isListingIdNotInCart = !isNFTinCart({
                contractAddress,
                tokenId,
                walletAddress
            })
            const isCartNotFull = walletCart?.nfts?.length < MAXIMUM_ITEMS_CART
            const isCurrencyValid = !walletCart.currency || walletCart.currency === currency

            if (isListingIdNotInCart && isCartNotFull && isCurrencyValid) {
                // Add the new listing ID to the array
                walletCart?.nfts?.push({
                    listingId,
                    contractAddress,
                    tokenId
                })

                // Set currency if not already set
                if (!walletCart.currency) {
                    walletCart.currency = currency
                }

                // Save updated cart data and sync across instances
                syncCartData(updatedCartData)

                addToast({
                    context: t('secondary:COMMON_ADDED_TO_CART'),
                    type: 'success',
                    dataTestID: {
                        toast: 'div-add-to-cart-toast'
                    }
                })
            } else {
                if (!isListingIdNotInCart) {
                    throw new Error(`Listing ${listingId} is already in the cart`)
                } else if (!isCartNotFull) {
                    throw new Error(`Cart is full (maximum ${MAXIMUM_ITEMS_CART} items)`)
                } else if (!isCurrencyValid) {
                    throw new Error(`Cannot mix currencies in cart`)
                }
            }

            return updatedCartData
        } catch (error) {
            console.error(error)
            return null
        }
    }

    const setErrorCallback = (errorCallback: IFlowCartState['errorCallback']) => {
        setFlowCart((f) => {
            return { ...f, errorCallback }
        })
    }

    const removeItemFromCart = ({
        contractAddress,
        tokenId,
        walletAddress,
        listingId,
        showToast = true
    }: {
        contractAddress: string
        tokenId: string
        walletAddress: string
        listingId: string
        showToast?: boolean
    }) => {
        try {
            // Create a copy of the cart data
            let updatedCartData: ICartData = { ...cartData }

            // Check if the wallet exists in the cart
            if (!updatedCartData[walletAddress]) {
                throw new Error(`No cart found for wallet ${walletAddress}`)
            }

            const walletCart = updatedCartData[walletAddress]

            // Check if listingId exists in the cart
            if (isNFTinCart({ contractAddress, tokenId, walletAddress })) {
                // Remove the listing ID from the array
                const filteredNfts =
                    walletCart?.nfts?.filter((nft) => nft?.contractAddress !== contractAddress || nft?.tokenId !== tokenId) || []

                updatedCartData[walletAddress].nfts = filteredNfts

                // If cart is empty, reset currency and remove the wallet entry
                if (filteredNfts?.length === 0) {
                    delete updatedCartData[walletAddress]
                }

                // Save updated cart data and sync across instances
                syncCartData(updatedCartData)

                if (showToast) {
                    addToast({
                        context: t('secondary:COMMON_REMOVE_FROM_CART'),
                        type: 'success',
                        dataTestID: {
                            toast: 'div-remove-from-cart-toast'
                        }
                    })
                }
            } else {
                throw new Error(`Listing ${listingId} is not in the cart`)
            }

            return updatedCartData
        } catch (error) {
            console.error(error)
            return null
        }
    }

    const clearCart = (walletAddress: string) => {
        let updatedCartData: ICartData = { ...cartData }

        if (walletAddress) {
            // Clear only specified wallet's cart
            delete updatedCartData[walletAddress]
        }

        syncCartData(updatedCartData)

        resetToInitialFlowCartState()
        return updatedCartData
    }

    const onViewItem = () => {
        closeCartSuccessModal()
        router.push(`/profile/${walletAddress}`)
    }

    return {
        addItemToCart,
        removeItemFromCart,
        isNFTinCart,
        clearCart,
        flowCart,
        closeCartModal,
        openCartModal,
        closeCartSuccessModal,
        submitCartModal,
        closeErrorModal,
        setErrorCallback,
        onViewItem,
        setPayWithNative
    }
}

export default useCart

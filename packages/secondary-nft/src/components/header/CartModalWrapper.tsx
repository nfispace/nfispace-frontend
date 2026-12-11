import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useSelector } from 'react-redux'

import useGetNativeBalance from '@hooks/useGetNativeBalance'
import useGetUserMultiCurrencyBalance from '@hooks/useGetUserMultiCurrencyBalance'
import { useIsWeb3Wallet } from '@hooks/useIsWeb3Wallet'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { useCartContext } from '@contexts/CartContext'
import { NATIVE_SYMBOL, WRAPPED_NATIVE_SYMBOL } from '@constants/chain'
import { env } from '@lib/env'

import PaymentTokenDropdown from '../PaymentTokenDropdown'

const CartModal = dynamic(() =>
    import('@marketplace/secondary-nft-uikit/src/components/organisms/CartModal/CartModal').then((mod) => mod.CartModal)
)

const LoadingModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/LoadingModal/LoadingModal'),
    {
        ssr: false
    }
)
const ErrorModal = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/ErrorModal/ErrorModal'), {
    ssr: false
})
const CartSuccessModal = dynamic(
    () =>
        import('@marketplace/secondary-nft-uikit/src/components/organisms/CartSuccessModal/CartSuccessModal').then(
            (mod) => mod.CartSuccessModal
        ),
    { ssr: false }
)

const CartModalWrapper = () => {
    const {
        flowCart,
        clearCart,
        removeItemFromCart,
        closeCartModal,
        openCartModal,
        closeErrorModal,
        closeCartSuccessModal,
        submitCartModal,
        onViewItem,
        setPayWithNative
    } = useCartContext()

    const { multiCurrencyBalance } = useGetUserMultiCurrencyBalance()

    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const { nativeBalance } = useGetNativeBalance(walletAddress)
    const isWeb3Wallet = useIsWeb3Wallet()

    const { t } = useTranslation()

    const cartCurrency = flowCart?.nfts?.price?.currency
    const isWrappedNativeCart = cartCurrency?.toUpperCase() === WRAPPED_NATIVE_SYMBOL
    const canUseNative = isWrappedNativeCart && isWeb3Wallet && !!env.NFT_SPACEPORT_GATEWAY
    const payWithNative = !!flowCart?.payWithNative && canUseNative
    const totalPrice = flowCart?.nfts?.price?.total || 0
    const isInSufficient = payWithNative
        ? nativeBalance < totalPrice
        : (multiCurrencyBalance?.[cartCurrency] || 0) < totalPrice

    return (
        <>
            <CartModal
                dataTestID={{
                    checkout: 'button-checkout-cart-modal',
                    clearAll: 'button-clear-cart-modal',
                    closeCart: 'button-close-cart-modal',
                    cartNavbar: flowCart?.nfts?.items?.length < 1 ? 'button-cart-navbar' : 'button-cart-with-item-navbar',
                    itemContainer: 'div-item-cart-modal',
                    itemImage: 'image-item-cart-modal',
                    totalItem: 'text-items-cart-modal',
                    noItemAddToCart: 'text-not-have-item-cart-modal'
                }}
                handleClickOutside={closeCartModal}
                isInSufficient={isInSufficient}
                items={flowCart?.nfts?.items || []}
                onCheckout={() => {
                    const listIds = flowCart?.nfts?.items?.map((item) => item?.listingId)
                    submitCartModal(listIds, +flowCart?.nfts?.price?.total)
                }}
                onClearAllItems={() => clearCart(walletAddress)}
                onOpenCartModal={openCartModal}
                onRemoveItem={({ contractAddress, listingId, tokenId }) =>
                    removeItemFromCart({
                        contractAddress,
                        listingId,
                        tokenId,
                        walletAddress,
                        showToast: false
                    })
                }
                totalPrice={flowCart?.nfts?.price}
                totalPriceSelector={
                    canUseNative ? (
                        <PaymentTokenDropdown
                            label={
                                <p className='typo-body3-med text-colors-text-primary'>
                                    {`${totalPrice?.toLocaleString()} ${payWithNative ? NATIVE_SYMBOL : WRAPPED_NATIVE_SYMBOL}`}
                                </p>
                            }
                            onChange={(token) => setPayWithNative(token === NATIVE_SYMBOL)}
                            placement='top'
                            value={payWithNative ? NATIVE_SYMBOL : WRAPPED_NATIVE_SYMBOL}
                        />
                    ) : undefined
                }
                visible={flowCart?.process === 'summary' && flowCart?.isVisibleModal}
                wordings={{
                    clearAll: t('secondary:COMMON_CLEAR_ALL'),
                    myCart: t('secondary:COMMON_MY_CART'),
                    items: t('secondary:COMMON_ITEMS_LOWERCASE'),
                    totalPrice: t('secondary:COMMON_TOTAL_PRICE_LOWERCASE'),
                    learnMore: t('secondary:COMMON_LEARN_MORE'),
                    checkout: t('secondary:COMMON_CHECKOUT'),
                    noItemAddToCart: t('secondary:CART_NO_ITEMS'),
                    insufficient: t('secondary:COMMON_INSUFFICIENT_BALANCE')
                }}
            />
            {flowCart?.process === 'loading' && flowCart?.isVisibleModal && (
                <LoadingModal
                    canCloseFromOutside={false}
                    isShowCloseButton={false}
                    visible={flowCart?.process === 'loading' && flowCart?.isVisibleModal}
                    wordings={{
                        description: t('secondary:BLOCK_MODAL_DESCRIPTION'),
                        title: t('secondary:COMMON_LOADING')
                    }}
                />
            )}
            {flowCart?.process === 'error' && flowCart?.isVisibleModal && (
                <ErrorModal
                    dataTestID={{
                        container: 'div-error-modal'
                    }}
                    onClose={closeErrorModal}
                    visible={flowCart?.process === 'error' && flowCart?.isVisibleModal}
                    wordings={{
                        title: flowCart?.errorMessage?.title || t('secondary:ERROR_SOMETHING_WRONG'),
                        description: flowCart?.errorMessage?.message || t('secondary:ERROR_OCCURRED'),
                        buttonLabel: t('secondary:COMMON_CLOSE')
                    }}
                />
            )}
            {flowCart?.process === 'success' && flowCart?.isVisibleModal && (
                <CartSuccessModal
                    dataTestID={{
                        txHash: 'button-transaction-received-modal',
                        itemContainer: 'div-item-received-modal',
                        modalContainer: 'div-received-modal'
                    }}
                    failedNfts={flowCart?.failedNfts || []}
                    nftList={flowCart?.nfts?.items}
                    onClose={() => {
                        closeCartSuccessModal()
                    }}
                    onViewItem={onViewItem}
                    txHash={flowCart?.txHash || ''}
                    visible={flowCart?.process === 'success' && flowCart?.isVisibleModal}
                    wordings={{
                        close: t('secondary:COMMON_CLOSE'),
                        transaction: t('secondary:COMMON_TRANSACTION'),
                        viewMyNft: t('secondary:COMMON_VIEW_MY_NFT'),
                        youReceived: t('secondary:RECEIVED_MODAL_YOU_RECEIVED'),
                        buyNftPartialFail: t('secondary:ERROR_BUY_NFT_PARTIAL_FAIL')
                    }}
                />
            )}
        </>
    )
}

export default CartModalWrapper

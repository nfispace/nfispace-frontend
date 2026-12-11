import useTranslation from 'next-translate/useTranslation'
import { useSelector } from 'react-redux'

import { IOptionButtonProps } from '@marketplace/secondary-nft-uikit/src/components/molecules/OptionButton/OptionButton'

import useConnectWallet from '@hooks/useConnectWallet'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { useCartContext } from '@contexts/CartContext'
import { ListingServiceListingResponse } from '@services/secondary/data-contracts'

const MAX_CART_ITEMS = 20

/** State and click handler for the add/remove-from-cart button next to Buy Now. */
export const useNftCartButton = (listing: ListingServiceListingResponse | undefined, isOwner: boolean) => {
    const { t } = useTranslation()
    const { walletAddress, isLoggedIn } = useSelector(appSelectorAuthenicationData)
    const { toggleSelectWalletModal } = useConnectWallet()
    const { addItemToCart, isNFTinCart, removeItemFromCart, flowCart } = useCartContext()

    const cartItem = { contractAddress: listing?.contract_address, tokenId: listing?.token_id, walletAddress }
    const isInCart = isNFTinCart(cartItem)
    const cartItemCount = flowCart?.nfts?.items?.length
    const isCartFull = cartItemCount >= MAX_CART_ITEMS
    // The cart can only hold listings priced in a single currency
    const isCurrencyMismatch = flowCart?.nfts?.price?.currency?.toUpperCase() !== listing?.currency && cartItemCount > 0

    const disabled = isCartFull || isCurrencyMismatch || isOwner

    const buttonType: IOptionButtonProps['type'] = listing?.nft_type === 'kap1155' ? 'none' : isInCart ? 'cartRemove' : 'cart'

    const dataTestID: IOptionButtonProps['dataTestID'] = {
        cartProfile: disabled
            ? 'button-add-to-cart-disabled-nft-detail'
            : isInCart
              ? 'button-remove-to-cart-nft-detail'
              : 'button-add-to-cart-nft-detail'
    }

    const tooltip = isOwner
        ? null
        : isCurrencyMismatch
          ? t('secondary:TOOLTIP_CART_CURRENCY_DIFFERENT')
          : isCartFull
            ? t('secondary:TOOLTIP_CART_MAX')
            : null

    const toggleCart = () => {
        if (!isLoggedIn) {
            toggleSelectWalletModal()
            return
        }
        if (!listing?.id || !walletAddress || !listing?.currency) return

        if (isNFTinCart(cartItem)) {
            removeItemFromCart({ ...cartItem, listingId: listing?.id })
        } else {
            addItemToCart({ ...cartItem, listingId: listing?.id, currency: listing?.currency })
        }
    }

    return { disabled, buttonType, dataTestID, tooltip, toggleCart }
}

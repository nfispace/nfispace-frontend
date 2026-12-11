import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useSelector } from 'react-redux'

import { CartIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/CartIcon'
import { CartRemoveIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/CartRemoveIcon'
import {
    type CurrencyType,
    type INFTCardProps,
    type IRarityBorder
} from '@marketplace/secondary-nft-uikit/src/components/organisms/NFTCard/NFTCard'

import { type NftServiceNftResponse } from '@services/secondary/data-contracts'
import { multiplyFloat } from '@helpers/calculate-float-helper'
import useConnectWallet from '@hooks/useConnectWallet'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'
import { useCartContext } from '@contexts/CartContext'

const NFTCardSkeletonCard = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/NFTCardSkeleton/NFTCardSkeleton')
)
const NFTCard = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/NFTCard/NFTCard'), {
    loading: () => <NFTCardSkeletonCard />
})

const MAX_CART_ITEMS = 20

const toNftCardDetail = (item: NftServiceNftResponse): INFTCardProps['detail'] => ({
    listing: item?.is_listing,
    nftId: item?.id || '',
    tokenNo: item?.token_id ? `${item?.token_id}` : '0',
    totalSupply: item?.quantity || 0,
    image: item?.image || '',
    name: item?.name || '',
    isVerify: item?.is_official,
    rarity: item?.rarity as IRarityBorder['rarity'],
    price: {
        price: item?.price ? statNumber(item?.price?.price) : 0,
        currency: mappingCurrency(item?.price?.price_currency) as CurrencyType,
        total: multiplyFloat([item?.price?.price || 0, item?.list_remain || 0]),
        lastSale: item?.last_sale ? statNumber(item?.last_sale?.price) : 0,
        lastSaleCurrency: mappingCurrency(item?.last_sale?.price_currency) as CurrencyType
    },
    listId: item?.list_id,
    nftType: item?.token_standard.includes('1155') ? '1155' : '721',
    listRemain: item?.list_remain,
    marketVersion: item?.listings?.find((l) => l?.id === item?.list_id)?.market_version
})

interface ICollectionNftCard {
    item: NftServiceNftResponse
    isOwner: boolean
    isSelected: boolean
    onClick: (detail: INFTCardProps['detail']) => void
}

/** NFT card of the items grid, with its add to / remove from cart button. */
const CollectionNftCard = ({ item, isOwner, isSelected, onClick }: ICollectionNftCard) => {
    const { t } = useTranslation()
    const { isLoggedIn, walletAddress } = useSelector(appSelectorAuthenicationData)
    const { toggleSelectWalletModal } = useConnectWallet()
    const { addItemToCart, removeItemFromCart, isNFTinCart, flowCart } = useCartContext()

    const detail = toNftCardDetail(item)
    const isListing = item?.is_listing
    const cartKey = { contractAddress: item?.contract_address, tokenId: item?.token_id, walletAddress }
    const inCart = isNFTinCart(cartKey)

    const userCart = flowCart?.nfts
    const isCartFull = userCart?.items?.length >= MAX_CART_ITEMS
    const isOtherCurrencyInCart =
        userCart?.price?.currency?.toLowerCase() !== item?.price?.price_currency?.toLowerCase() && userCart?.items?.length > 0

    const optionButtonTestId =
        isCartFull || isOtherCurrencyInCart
            ? 'button-add-to-cart-disabled-nft-card'
            : inCart
              ? 'button-remove-to-cart-nft-card'
              : 'button-add-to-cart-nft-card'

    const tooltip = isOtherCurrencyInCart
        ? t('secondary:TOOLTIP_CART_CURRENCY_DIFFERENT')
        : isCartFull && !inCart
          ? t('secondary:TOOLTIP_CART_MAX')
          : null

    const menuButtonIcon =
        item?.nft_content_type === 'kap1155' ? null : inCart ? <CartRemoveIcon size={24} /> : <CartIcon color='#FFFFFF' />

    const toggleCart = () => {
        if (!isLoggedIn) {
            toggleSelectWalletModal()
        } else if (isNFTinCart(cartKey)) {
            removeItemFromCart({ ...cartKey, listingId: item?.list_id })
        } else {
            addItemToCart({ ...cartKey, listingId: item?.list_id, currency: item?.price?.price_currency })
        }
    }

    return (
        <NFTCard
            dataTestID={{
                optionButton: optionButtonTestId,
                primaryButton: '',
                tooltipContainer: isCartFull ? 'div-tooltip-maximum-capacity' : 'div-tooltip-differenct-currency'
            }}
            detail={detail}
            disableHoveredLabel={isOwner || !isListing}
            isSelected={isSelected}
            menuButtonIcon={menuButtonIcon}
            onClick={() => onClick(detail)}
            onClickMenu={toggleCart}
            wordings={{
                label: !isOwner && isListing && t('secondary:COMMON_BUY_NOW'),
                lastSales: t('secondary:COMMON_LAST_SALES'),
                price: t('secondary:COMMON_PRICE'),
                tooltip
            }}
        />
    )
}

export default CollectionNftCard

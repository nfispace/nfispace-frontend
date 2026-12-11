import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useSelector } from 'react-redux'

import { CartIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/CartIcon'
import { CartRemoveIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/CartRemoveIcon'
import { EllipsisIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/EllipsisIcon/EllipsisIcon'
import { EyeIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/EyeIcon/EyeIcon'
import { PaperPlaneIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/PaperPlaneIcon/PaperPlaneIcon'
import {
    CurrencyType,
    INFTCardProps,
    IRarityBorder,
    NFTCard
} from '@marketplace/secondary-nft-uikit/src/components/organisms/NFTCard/NFTCard'

import { NftServiceNftResponse } from '@services/secondary/data-contracts'
import useConnectWallet from '@hooks/useConnectWallet'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { useCartContext } from '@contexts/CartContext'

const DropdownListItem = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/molecules/DropdownListItem/DropdownListItem')
)

const MAX_CART_ITEMS = 20

interface IProfileNftCardProps {
    detail: NftServiceNftResponse
    index: number
    /** Profile being viewed; its holding is shown as the card's supply */
    address: string
    isOwner: boolean
    onClick: () => void
    onTransfer: () => void
}

const toCardDetail = (detail: NftServiceNftResponse, address: string): INFTCardProps['detail'] => ({
    listing: detail?.is_listing || false,
    tokenNo: detail?.token_id ? `${detail?.token_id}` : '0',
    nftId: detail?.id || '',
    totalSupply:
        detail?.nft_ownerships?.find((list) => list.wallet_address.toLowerCase() === address.toLowerCase())?.quantity || 0,
    image: detail?.image || '',
    name: detail?.name || '',
    isVerify: detail?.is_official || false,
    rarity: (detail?.rarity as IRarityBorder['rarity']) || 'normal',
    price: {
        price: detail?.price?.price ? detail?.price?.price : 0,
        currency: detail?.price?.price_currency as CurrencyType,
        total: detail?.price?.price ? Number(detail?.price?.price) * Number(detail?.list_remain) || 0 : 0,
        lastSale: detail?.last_sale?.price ? detail?.last_sale?.price : 0,
        lastSaleCurrency: detail?.last_sale?.price_currency as CurrencyType
    },
    listId: detail?.list_id,
    listRemain: detail?.list_remain,
    nftType: detail?.token_standard?.includes('1155') ? '1155' : '721'
})

/**
 * One NFT in the profile grid. Owners get transfer/view options; visitors get a cart toggle.
 */
const ProfileNftCard = ({ detail, index, address, isOwner, onClick, onTransfer }: IProfileNftCardProps) => {
    const { t } = useTranslation()
    const { toggleSelectWalletModal } = useConnectWallet()
    const { walletAddress, isLoggedIn } = useSelector(appSelectorAuthenicationData)
    const { flowCart, isNFTinCart, addItemToCart, removeItemFromCart } = useCartContext()

    const cartKey = { contractAddress: detail?.contract_address, tokenId: detail?.token_id, walletAddress }
    const inCart = isNFTinCart(cartKey)
    const userCart = flowCart?.nfts
    const isMyListing = detail?.listings?.find((list) => list?.from?.toLowerCase() === walletAddress?.toLowerCase())

    const toggleCart = () => {
        if (isOwner) return
        if (!isLoggedIn) {
            toggleSelectWalletModal()
            return
        }
        if (inCart) {
            removeItemFromCart({ ...cartKey, listingId: detail?.list_id })
        } else {
            addItemToCart({ ...cartKey, listingId: detail?.list_id, currency: detail?.price?.price_currency })
        }
    }

    const menuButtonIcon = isOwner ? (
        <EllipsisIcon color='white' size={24} />
    ) : detail?.nft_content_type === 'kap1155' ? null : inCart ? (
        <CartRemoveIcon size={24} />
    ) : (
        <CartIcon color='#FFFFFF' />
    )

    const ownerOptions = [
        <DropdownListItem
            dataTestID={{ button: `dropdown-list-transfer-${index}` }}
            icon={<PaperPlaneIcon color='var(--colors-text-primary)' />}
            key={`dropdown-list-transfer`}
            listCss='bg-colors-background-tertiary'
            onClick={onTransfer}
            wordings={{ label: t('secondary:COMMON_TRANSFER') }}
        />,
        <Link href={`/nft/` + detail?.id} key={`dropdown-list-view`}>
            <DropdownListItem
                dataTestID={{ button: `dropdown-list-view-${index}` }}
                icon={<EyeIcon color='var(--colors-text-primary)' />}
                key={`dropdown-list-view`}
                listCss='bg-colors-background-tertiary'
                wordings={{ label: t('secondary:COMMON_VIEW_DETAIL') }}
            />
        </Link>
    ]

    const label = isOwner
        ? detail?.is_listing && isMyListing
            ? t('secondary:COMMON_CANCEL_LISTING')
            : t('secondary:COMMON_LIST_FOR_SALE')
        : detail?.is_listing
          ? t('secondary:COMMON_BUY_NOW')
          : ''

    const isCartCurrencyDifferent =
        userCart?.price?.currency?.toLowerCase() !== detail?.price?.price_currency?.toLowerCase() && userCart?.items?.length > 0
    const isCartFull = userCart?.items?.length >= MAX_CART_ITEMS && !inCart
    const tooltip = isOwner
        ? null
        : isCartCurrencyDifferent
          ? t('secondary:TOOLTIP_CART_CURRENCY_DIFFERENT')
          : isCartFull
            ? t('secondary:TOOLTIP_CART_MAX')
            : null

    return (
        <NFTCard
            dataTestID={{
                primaryButton: `primary-button-nft-card-${index}`,
                optionButton: `option-button-nft-card-${index}`,
                tooltipContainer: ''
            }}
            detail={toCardDetail(detail, address)}
            disableHoveredLabel={!isOwner && !detail?.is_listing}
            menuButtonIcon={menuButtonIcon}
            onClick={onClick}
            onClickMenu={toggleCart}
            options={isOwner ? ownerOptions : null}
            wordings={{
                label,
                lastSales: t('secondary:COMMON_LAST_SALES'),
                price: t('secondary:COMMON_PRICE'),
                tooltip
            }}
        />
    )
}

export default ProfileNftCard

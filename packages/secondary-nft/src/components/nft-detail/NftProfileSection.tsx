import dayjs from 'dayjs'
import useTranslation from 'next-translate/useTranslation'
import { useSelector } from 'react-redux'

import { NftDetail, isSameAddress } from '@hooks/nft-detail/nftDetailHelpers'
import { useNftCartButton } from '@hooks/nft-detail/useNftCartButton'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { mappingCurrency } from '@utils/mappingCurrency'
import { ListingServiceListingResponse, OfferServiceOffer } from '@services/secondary/data-contracts'

import Profile from './Profile'

interface INftProfileSectionProps {
    nftDetail: NftDetail
    loading: boolean
    isOwner: boolean
    ownerNftQuantity?: number
    ownerListing?: ListingServiceListingResponse
    /** Cheapest listing overall, shown as the price. */
    lowestPriceListing?: ListingServiceListingResponse
    /** Cheapest listing the current wallet can buy. */
    defaultListing?: ListingServiceListingResponse
    checkoutListing?: ListingServiceListingResponse
    bestOffer?: OfferServiceOffer
    hasOffers: boolean
    onBuyNow: () => void
    onChangeBuyQuantity: (value: number) => void
    onMakeOffer: () => void
    onListing: () => void
    onCancelListing: () => void
    onAcceptOffer: () => void
    onShare: () => void
    onTransfer: () => void
}

/** Maps NFT detail data onto the Profile summary card. */
const NftProfileSection = ({
    nftDetail,
    loading,
    isOwner,
    ownerNftQuantity,
    ownerListing,
    lowestPriceListing,
    defaultListing,
    checkoutListing,
    bestOffer,
    hasOffers,
    onBuyNow,
    onChangeBuyQuantity,
    onMakeOffer,
    onListing,
    onCancelListing,
    onAcceptOffer,
    onShare,
    onTransfer
}: INftProfileSectionProps) => {
    const { t } = useTranslation()
    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const cart = useNftCartButton(checkoutListing, isOwner)

    const formatSaleEnd = (unixSeconds?: number) => {
        if (!unixSeconds) return ''
        const date = dayjs(unixSeconds * 1000)
        return `${t('secondary:COMMON_SALE_ENDS')} ${date?.format('MMMM D,YYYY')} ${t('secondary:COMMON_AT')} ${date?.format(
            'hh:mm A'
        )}`
    }

    const ownerBy =
        nftDetail?.detail?.token_standard === 'kap721'
            ? nftDetail?.owner_addresses?.[0] || ''
            : lowestPriceListing?.from?.toLowerCase()

    return (
        <Profile
            cartButtonType={cart.buttonType}
            dataTestID={cart.dataTestID}
            disabledCart={cart.disabled}
            estimatePriceCurrency={mappingCurrency('usd')}
            isBurn={!nftDetail?.owner_addresses}
            isCanBuy={!isSameAddress(defaultListing?.from, walletAddress)}
            isHasOffer={hasOffers}
            isListing={nftDetail?.is_listing}
            isOwner={isOwner}
            isOwnerListing={(Number(ownerListing?.remain) || 0) > 0}
            loading={loading}
            maxInputBuy={defaultListing?.remain || 1}
            nftName={nftDetail?.name}
            nftType={nftDetail?.detail?.token_standard}
            offerDetail={bestOffer}
            onChangeBuyQuantity={onChangeBuyQuantity}
            onClickAcceptOffer={onAcceptOffer}
            onClickBuyNow={onBuyNow}
            onClickCancelListing={onCancelListing}
            onClickCart={cart.toggleCart}
            onClickListing={onListing}
            onClickMakeOffer={onMakeOffer}
            onClickShare={onShare}
            onTransfer={onTransfer}
            ownerBy={ownerBy}
            ownerListingPrice={ownerListing?.price}
            ownerListingPriceCurrency={mappingCurrency(ownerListing?.currency)}
            ownerQuantity={ownerNftQuantity - (Number(ownerListing?.quantity) || 0)}
            price={lowestPriceListing?.price ?? nftDetail?.offer_price}
            priceCurrency={`${mappingCurrency(lowestPriceListing?.currency || nftDetail?.offer_currency)}`}
            quantity={nftDetail?.detail?.supply}
            saleEnd={formatSaleEnd(nftDetail?.listing_end_date)}
            saleEndOwner={formatSaleEnd(ownerListing?.end_time)}
            storeContractAddress={nftDetail?.detail?.contract_address}
            storeName={nftDetail?.collection_name}
            supply={nftDetail?.detail?.supply}
            walletAddress={walletAddress}
            wordings={{
                share: t('secondary:COMMON_SHARE'),
                ownerBy: t('secondary:COMMON_OWNED_BY'),
                price: t('secondary:COMMON_PRICE'),
                buyNow: t('secondary:COMMON_BUY_NOW'),
                tooltip: t('secondary:NFT_HANDLE_1155_DESCRIPTION'),
                makeOffer: t('secondary:COMMON_MAKE_OFFER'),
                listing: t('secondary:COMMON_LIST_FOR_SALE'),
                acceptOffer: t('secondary:COMMON_ACCEPT_OFFER'),
                cancelListing: t('secondary:COMMON_CANCEL_LISTING'),
                transfer: t('secondary:COMMON_TRANSFER'),
                owned: t('secondary:COMMON_AVAILABLE'),
                sell: t('secondary:COMMON_SELL'),
                buy: t('secondary:COMMON_BUY'),
                bestOffer: t('secondary:COMMON_BEST_OFFER'),
                cartDisabled: t('secondary:TOOLTIP_CART_CURRENCY_DIFFERENT'),
                tooltipCart: cart.tooltip
            }}
        />
    )
}

export default NftProfileSection

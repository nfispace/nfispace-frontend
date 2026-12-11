import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useSelector } from 'react-redux'

import { NftDetail } from '@hooks/nft-detail/nftDetailHelpers'
import { ListingFlow } from '@hooks/nft-detail/useListingFlow'
import { appSelectorMultiCurrencyEstimatePrice } from '@redux/slice/price/multiCurrencyEstimatePriceSlice'
import { WRAPPED_NATIVE_SYMBOL } from '@constants/chain'
import { CurrencyApiResponseCurrency } from '@services/secondary/data-contracts'

import { DEFAULT_LISTING_DURATION, DURATION_DEFINITIONS, DURATION_OPTIONS, MODAL_TITLE_CSS } from './modalConstants'

const ListingModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/ListingModal/ListingModal'),
    { ssr: false }
)
const MainNftModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'),
    { ssr: false }
)

interface IListingModalsProps {
    nftDetail: NftDetail
    listing: ListingFlow
    currencyList: CurrencyApiResponseCurrency[]
    platformFee: number
    ownerNftQuantity?: number
    onSubmit: ListingFlow['submitListing']
}

const ListingModals = ({ nftDetail, listing, currencyList, platformFee, ownerNftQuantity, onSubmit }: IListingModalsProps) => {
    const { t } = useTranslation()
    const { multiCurrencyEstimatePrice } = useSelector(appSelectorMultiCurrencyEstimatePrice)
    const { flowListing, closeListingModal, closeModal } = listing

    return (
        <>
            <ListingModal
                currencyList={currencyList}
                defaultDuration={DEFAULT_LISTING_DURATION}
                haveQuantity={ownerNftQuantity > 0 && nftDetail?.detail?.token_standard === 'kap1155'}
                key='nft-listing-modal'
                multiEstimatePrice={multiCurrencyEstimatePrice}
                nftDetail={{
                    collectionName: nftDetail?.collection_name,
                    isVerify: nftDetail?.is_official,
                    name: nftDetail?.name,
                    ownedTotal: ownerNftQuantity,
                    src: nftDetail?.image,
                    srcType: 'IMAGE',
                    royaltyFee: nftDetail?.detail?.royalty_fee,
                    platformFee,
                    nftType: nftDetail?.detail?.token_standard
                }}
                onClose={closeListingModal}
                onSubmit={onSubmit}
                platformFeeCurrency={WRAPPED_NATIVE_SYMBOL}
                royaltyFeeCurrency={WRAPPED_NATIVE_SYMBOL}
                termAndConditionLink={'/terms'}
                timeList={DURATION_OPTIONS}
                timeObjCalculate={DURATION_DEFINITIONS}
                visible={flowListing?.process === 'listing' && flowListing?.isVisibleModal}
                wordings={{
                    cancelButton: t('secondary:COMMON_CANCEL'),
                    duration: t('secondary:COMMON_DURATION'),
                    expireDate: t('secondary:COMMON_EST'),
                    agree: 'secondary:COMMON_CONDITION_AGREE',
                    listingPrice: t('secondary:LISTING_PRICE'),
                    available: t('secondary:COMMON_AVAILABLE'),
                    platformFee: t('secondary:COMMON_PLATFORM_FEE'),
                    quantity: t('secondary:COMMON_QUANTITY'),
                    royaltyFee: t('secondary:COMMON_ROYALTY_FEE'),
                    setPrice: t('secondary:COMMON_SET_A_PRICE'),
                    submitButton: t('secondary:COMMON_LIST_FOR_SALE'),
                    summary: t('secondary:COMMON_SUMMARY'),
                    title: t('secondary:COMMON_LISTING_NFT'),
                    totalEarning: t('secondary:COMMON_TOTAL_EARNING'),
                    alertValidPrice: t('secondary:ERROR_VALID_AMOUNT')
                }}
            />

            <MainNftModal
                description={nftDetail?.collection_name}
                firstGroupItems={[
                    {
                        name: t('secondary:COMMON_QUANTITY'),
                        value: flowListing?.payload?.quantity?.toString() || '1'
                    }
                ]}
                image={nftDetail?.image}
                isShowCloseButton={true}
                name={nftDetail?.name}
                onClickPrimaryButton={() => closeModal('listingSuccessful')}
                onClose={() => closeModal('listingSuccessful')}
                title={t('secondary:COMMON_LISTING_SUCCESS')}
                titleCss={MODAL_TITLE_CSS}
                visible={flowListing?.process === 'listingSuccessful' && flowListing?.isVisibleModal}
                wordings={{
                    primaryButtonText: t('secondary:COMMON_CLOSE'),
                    secondaryButtonText: ''
                }}
            />
        </>
    )
}

export default ListingModals

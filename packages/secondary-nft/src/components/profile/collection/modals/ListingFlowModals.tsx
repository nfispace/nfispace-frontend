import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useSelector } from 'react-redux'

import { TProfileNftActions } from '@hooks/profile/useProfileNftActions'
import { appSelectorMultiCurrencyEstimatePrice } from '@redux/slice/price/multiCurrencyEstimatePriceSlice'
import { WRAPPED_NATIVE_SYMBOL } from '@constants/chain'

const ListingModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/ListingModal/ListingModal'),
    { ssr: false }
)
const MainNftModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'),
    { ssr: false }
)

const DURATION_LIST = [
    { key: '1D', name: '1 Day' },
    { key: '3D', name: '3 Days' },
    { key: '7D', name: '7 Days' },
    { key: '14D', name: '14 Days' },
    { key: '30D', name: '30 Days' }
]

const DEFAULT_DURATION = { key: '3D', name: '3 Days' }

const DURATION_CALCULATION: Record<string, { type: 'day'; value: number }> = {
    '1D': { type: 'day', value: 1 },
    '3D': { type: 'day', value: 3 },
    '7D': { type: 'day', value: 7 },
    '14D': { type: 'day', value: 14 },
    '30D': { type: 'day', value: 30 }
}

const LISTING_MODAL_TEST_IDS = {
    closeButton: 'close-button-listing-modal-profile',
    inputPrice: 'input-price-listing-modal-profile',
    optionCurrency: 'option-currency-listing-modal-profile',
    dropdownItemCurrency: 'dropdown-item-currency-listing-modal-profile',
    increaseQuantity: 'increase-quantity-listing-modal-profile',
    decreaseQuantity: 'decrease-quantity-listing-modal-profile',
    inputQuantity: 'input-quantity-listing-modal-profile',
    optionDuration: 'option-duration-listing-modal-profile',
    itemDropdownDuration: 'dropdown-item-duration-listing-modal-profile',
    arrowOptionDuration: 'arrow-dropdown-option-listing-modal-profile',
    checkBoxTerm: 'checkbox-terms-listing-modal-profile',
    cancalButton: 'cancel-button-listing-modal-profile',
    submitButton: 'submit-button-listing-modal-profile'
}

interface IListingFlowModalsProps {
    actions: TProfileNftActions
    onDone: () => void
}

/** Listing form (price, currency, quantity, duration) and its success modal. */
const ListingFlowModals = ({ actions, onDone }: IListingFlowModalsProps) => {
    const { t } = useTranslation()
    const multiCurrency = useSelector(appSelectorMultiCurrencyEstimatePrice)
    const { currentFlow, currencyList, submitListing } = actions
    const { flowListing, resetInitialStatelistingFlow } = actions.listing

    const isListingFlow = currentFlow === 'listing'
    const listingDetail = flowListing?.listingDetail

    const closeSuccess = () => {
        resetInitialStatelistingFlow()
        onDone()
    }

    return (
        <>
            {currencyList && (
                <ListingModal
                    currencyList={currencyList}
                    dataTestID={LISTING_MODAL_TEST_IDS}
                    defaultDuration={DEFAULT_DURATION}
                    haveQuantity={isListingFlow && flowListing?.nftType === 'kap1155'}
                    multiEstimatePrice={multiCurrency?.multiCurrencyEstimatePrice}
                    nftDetail={
                        isListingFlow
                            ? {
                                  collectionName: listingDetail?.collectionName,
                                  name: listingDetail?.name,
                                  isVerify: listingDetail?.isVerify,
                                  ownedTotal: listingDetail?.ownedTotal,
                                  src: listingDetail?.src,
                                  srcType: listingDetail?.srcType,
                                  royaltyFee: listingDetail?.royalty_fee,
                                  platformFee: listingDetail?.platform_fee
                              }
                            : null
                    }
                    onClose={isListingFlow ? resetInitialStatelistingFlow : null}
                    onSubmit={submitListing}
                    platformFeeCurrency={WRAPPED_NATIVE_SYMBOL}
                    royaltyFeeCurrency={WRAPPED_NATIVE_SYMBOL}
                    termAndConditionLink={'/terms'}
                    timeList={DURATION_LIST}
                    timeObjCalculate={DURATION_CALCULATION}
                    visible={isListingFlow ? flowListing?.isVisibleModal && flowListing?.process === 'listing' : false}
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
                        title: isListingFlow ? t('secondary:COMMON_LISTING_NFT') : '',
                        totalEarning: t('secondary:COMMON_TOTAL_EARNING'),
                        alertValidPrice: t('secondary:ERROR_VALID_AMOUNT')
                    }}
                />
            )}
            {isListingFlow && (
                <MainNftModal
                    description={listingDetail?.collectionName}
                    firstGroupItems={[{ name: t('secondary:COMMON_QUANTITY'), value: listingDetail?.quantity?.toString() }]}
                    image={listingDetail?.src}
                    isShowCloseButton={true}
                    name={listingDetail?.name}
                    onClickPrimaryButton={closeSuccess}
                    onClose={closeSuccess}
                    title={t('secondary:COMMON_LISTING_SUCCESS')}
                    visible={flowListing?.process === 'listingSuccessful' && flowListing?.isVisibleModal}
                    wordings={{ primaryButtonText: t('secondary:COMMON_CLOSE'), secondaryButtonText: '' }}
                >
                    <></>
                </MainNftModal>
            )}
        </>
    )
}

export default ListingFlowModals

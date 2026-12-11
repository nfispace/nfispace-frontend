import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useSelector } from 'react-redux'

import { ISubmitValue } from '@marketplace/secondary-nft-uikit/src/components/organisms/MakeOfferModal/MakeOfferModal'

import { NftDetail } from '@hooks/nft-detail/nftDetailHelpers'
import { MakeOfferFlow } from '@hooks/nft-detail/useMakeOfferFlow'
import { appSelectorMultiCurrencyEstimatePrice } from '@redux/slice/price/multiCurrencyEstimatePriceSlice'
import { mappingCurrency } from '@utils/mappingCurrency'
import { CurrencyApiResponseCurrency } from '@services/secondary/data-contracts'

import { DURATION_DEFINITIONS, DURATION_OPTIONS, MODAL_TITLE_CSS } from './modalConstants'

const MakeOfferModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MakeOfferModal/MakeOfferModal'),
    { ssr: false }
)
const MainNftModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'),
    { ssr: false }
)

interface IOfferModalsProps {
    nftDetail: NftDetail
    offer: MakeOfferFlow
    currencyList: CurrencyApiResponseCurrency[]
    userBalance: Record<string, number>
    ownerNftQuantity?: number
    onSubmit: (value: ISubmitValue) => void
}

const OfferModals = ({ nftDetail, offer, currencyList, userBalance, ownerNftQuantity, onSubmit }: IOfferModalsProps) => {
    const { t } = useTranslation()
    const { multiCurrencyEstimatePrice } = useSelector(appSelectorMultiCurrencyEstimatePrice)
    const { flowOffer, closeModal } = offer

    return (
        <>
            <MakeOfferModal
                currencyList={currencyList}
                disableSubmit={false}
                estimateCurrency={mappingCurrency('usd')}
                multiEstimatePrice={multiCurrencyEstimatePrice}
                nftDetail={{
                    src: nftDetail?.image,
                    srcType: 'IMAGE',
                    name: nftDetail?.name,
                    collectionName: nftDetail?.collection_name,
                    isVerify: nftDetail?.is_official
                }}
                onCancel={() => closeModal('offer')}
                onClose={() => closeModal('offer')}
                onSubmit={onSubmit}
                quantity={nftDetail?.detail?.supply - (ownerNftQuantity || 0)}
                termConditionLink={'/terms'}
                timeList={DURATION_OPTIONS}
                timeObjCalculate={DURATION_DEFINITIONS}
                typeNFT={nftDetail?.detail?.token_standard === 'kap721' ? '721' : '1155'}
                userBalance={userBalance}
                visible={flowOffer?.process === 'offer' && flowOffer?.isVisibleModal}
                wordings={{
                    title: t('secondary:COMMON_MAKE_NFT_OFFER'),
                    setPrice: t('secondary:COMMON_SET_A_PRICE'),
                    quantity: t('secondary:COMMON_QUANTITY'),
                    duration: t('secondary:COMMON_DURATION'),
                    expireDate: t('secondary:COMMON_EST'),
                    total: t('secondary:COMMON_TOTAL'),
                    walletBalance: t('secondary:COMMON_WALLET_BALANCE'),
                    agree: t('secondary:COMMON_CONDITION_AGREE'),
                    cancelButton: t('secondary:COMMON_CANCEL'),
                    submitButton: t('secondary:COMMON_MAKE_OFFER'),
                    alertValidPrice: t('secondary:ERROR_VALID_AMOUNT')
                }}
            />

            <MainNftModal
                description={nftDetail?.collection_name}
                firstGroupItems={[{ name: 'Quantity', value: `${flowOffer?.payload?.quantity}` }]}
                image={nftDetail?.image}
                isShowCloseButton={false}
                name={nftDetail?.name}
                onClickPrimaryButton={() => closeModal('offerSuccessful')}
                title={t('secondary:COMMON_OFFER_SUCCESS')}
                titleCss={MODAL_TITLE_CSS}
                visible={flowOffer?.process === 'offerSuccessful' && flowOffer?.isVisibleModal}
                wordings={{
                    primaryButtonText: t('secondary:COMMON_CLOSE'),
                    secondaryButtonText: ''
                }}
            />
        </>
    )
}

export default OfferModals

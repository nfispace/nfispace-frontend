import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import { minusFloat, multiplyFloat } from '@helpers/calculate-float-helper'
import { NftDetail } from '@hooks/nft-detail/nftDetailHelpers'
import { AcceptOfferFlow } from '@hooks/nft-detail/useAcceptOfferFlow'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'

import { MODAL_TITLE_CSS } from './modalConstants'
import TransactionLink from './TransactionLink'

const MainNftModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'),
    { ssr: false }
)

interface IAcceptOfferModalsProps {
    nftDetail: NftDetail
    accept: AcceptOfferFlow
    platformFee: number
    ownerNftQuantity?: number
}

const AcceptOfferModals = ({ nftDetail, accept, platformFee, ownerNftQuantity }: IAcceptOfferModalsProps) => {
    const { t } = useTranslation()
    const { flowAccept, selectedOffer, confirmAccept, closeModal } = accept
    const royaltyFee = nftDetail?.detail?.royalty_fee
    const offerSymbol = mappingCurrency(selectedOffer?.offer_price?.symbol)

    /** What the seller receives after platform and royalty fees. */
    const earningAfterFees = (price: number, quantity: number) => {
        const totalOfferPrice = (price * 1000 * quantity) / 1000
        const platformFeeAmount = (totalOfferPrice * platformFee) / 100 || 0
        const royaltyFeeAmount = (totalOfferPrice * royaltyFee) / 100 || 0

        return `${statNumber(minusFloat([totalOfferPrice, platformFeeAmount, royaltyFeeAmount]), 4)} ${offerSymbol}`
    }

    const offerAmount = (...factors: number[]) =>
        `${statNumber(multiplyFloat([selectedOffer?.offer_price?.price, selectedOffer?.quantity, ...factors]), 4)} ${offerSymbol}`

    return (
        <>
            <MainNftModal
                description={nftDetail?.collection_name}
                disablePrimaryButton={selectedOffer?.quantity > ownerNftQuantity}
                firstGroupItems={[
                    { name: t('secondary:COMMON_QUANTITY'), value: `${selectedOffer?.quantity}` },
                    { name: t('secondary:COMMON_OFFER_PRICE'), value: offerAmount() },
                    { name: `${t('secondary:COMMON_PLATFORM_FEE')} ${platformFee}%`, value: offerAmount(platformFee / 100) },
                    { name: t('secondary:COMMON_ROYALTY_FEE') + ` ${royaltyFee}%`, value: offerAmount(royaltyFee / 100) }
                ]}
                image={nftDetail?.image}
                name={nftDetail?.name}
                onClickPrimaryButton={confirmAccept}
                onClose={() => closeModal('accept')}
                secondGroupItems={[
                    {
                        name: 'Total Earning',
                        value: earningAfterFees(selectedOffer?.offer_price?.price, selectedOffer?.quantity)
                    }
                ]}
                title={t('secondary:COMMON_ACCEPT_OFFER')}
                titleCss={MODAL_TITLE_CSS}
                visible={flowAccept?.process === 'accept' && flowAccept?.isVisibleModal}
                wordings={{
                    primaryButtonText: t('secondary:COMMON_ACCEPT_OFFER'),
                    secondaryButtonText: ''
                }}
            />

            <MainNftModal
                description={nftDetail?.collection_name}
                firstGroupItems={[
                    { name: t('secondary:COMMON_TRANSACTION'), value: <TransactionLink txHash={flowAccept?.txHash} /> },
                    { name: t('secondary:COMMON_QUANTITY'), value: flowAccept?.currentAcceptOffer?.quantity?.toString() }
                ]}
                image={nftDetail?.image}
                isShowCloseButton={true}
                name={nftDetail?.name}
                onClickPrimaryButton={() => closeModal('acceptSuccessful')}
                onClose={() => closeModal('acceptSuccessful')}
                secondGroupItems={[
                    {
                        name: 'Total Earning',
                        value: earningAfterFees(
                            Number(flowAccept?.currentAcceptOffer?.offer_price?.price),
                            Number(flowAccept?.currentAcceptOffer?.quantity)
                        )
                    }
                ]}
                title={t('secondary:COMMON_ACCEPT_OFFER_SUCCESS')}
                titleCss={MODAL_TITLE_CSS}
                visible={flowAccept?.process === 'acceptSuccessful' && flowAccept?.isVisibleModal}
                wordings={{
                    primaryButtonText: t('secondary:COMMON_CLOSE'),
                    secondaryButtonText: ''
                }}
            />
        </>
    )
}

export default AcceptOfferModals

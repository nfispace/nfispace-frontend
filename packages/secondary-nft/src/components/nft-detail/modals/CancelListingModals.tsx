import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import { NftDetail } from '@hooks/nft-detail/nftDetailHelpers'
import { CancelListingFlow } from '@hooks/nft-detail/useCancelListingFlow'
import { ListingServiceListingResponse } from '@services/secondary/data-contracts'

import { MODAL_TITLE_CSS } from './modalConstants'

const MainNftModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'),
    { ssr: false }
)

interface ICancelListingModalsProps {
    nftDetail: NftDetail
    cancelListing: CancelListingFlow
    ownerListing?: ListingServiceListingResponse
}

const CancelListingModals = ({ nftDetail, cancelListing, ownerListing }: ICancelListingModalsProps) => {
    const { t } = useTranslation()
    const { flowCancelListing, confirmCancel, closeModal } = cancelListing

    return (
        <>
            <MainNftModal
                description={nftDetail?.collection_name}
                firstGroupItems={[{ name: 'Quantity', value: ownerListing?.remain?.toString() || '0' }]}
                image={nftDetail?.image}
                isShowCloseButton
                name={nftDetail?.name}
                onClickPrimaryButton={confirmCancel}
                onClose={() => closeModal('cancel')}
                title={t('secondary:COMMON_CANCEL_LISTING')}
                titleCss={MODAL_TITLE_CSS}
                visible={flowCancelListing?.process === 'cancel' && flowCancelListing?.isVisibleModal}
                wordings={{
                    primaryButtonText: t('secondary:COMMON_CONFIRM'),
                    secondaryButtonText: ''
                }}
            />

            <MainNftModal
                description={nftDetail?.collection_name}
                firstGroupItems={[{ name: 'Quantity', value: flowCancelListing?.cancelItem?.remain?.toString() || '0' }]}
                image={nftDetail?.image}
                isShowCloseButton={true}
                name={nftDetail?.name}
                onClickPrimaryButton={() => closeModal('cancelSuccessful')}
                onClose={() => closeModal('cancelSuccessful')}
                title={t('secondary:COMMON_CANCEL_LISTING_SUCCESS')}
                titleCss={MODAL_TITLE_CSS}
                visible={flowCancelListing?.process === 'cancelSuccessful' && flowCancelListing?.isVisibleModal}
                wordings={{
                    primaryButtonText: t('secondary:COMMON_CLOSE'),
                    secondaryButtonText: ''
                }}
            />
        </>
    )
}

export default CancelListingModals

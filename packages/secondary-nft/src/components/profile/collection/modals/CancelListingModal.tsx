import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import { TProfileNftActions } from '@hooks/profile/useProfileNftActions'

const MainNftModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'),
    { ssr: false }
)

interface ICancelListingModalProps {
    actions: TProfileNftActions
    onDone: () => void
}

/** Confirm-cancel and cancel-success steps of the cancel listing flow. */
const CancelListingModal = ({ actions, onDone }: ICancelListingModalProps) => {
    const { t } = useTranslation()
    const { flowCancelListing, submitCancelListingModal, resetInitialStateCancellistingFlow } = actions.cancelListing

    if (actions.currentFlow !== 'cancelListing') return null

    const detail = flowCancelListing?.cancelListingDetail
    const isConfirmStep = flowCancelListing?.process === 'cancelListing'
    const isSuccessStep = flowCancelListing?.process === 'cancelListingSuccessful'

    const onClickPrimaryButton = isConfirmStep
        ? () => submitCancelListingModal()
        : isSuccessStep
          ? () => {
                resetInitialStateCancellistingFlow()
                onDone()
            }
          : null

    return (
        <MainNftModal
            description={detail?.collectionName}
            firstGroupItems={[{ name: t('secondary:COMMON_QUANTITY'), value: detail?.quantity?.toString() }]}
            image={detail?.src}
            isShowCloseButton={true}
            name={detail?.name}
            onClickPrimaryButton={onClickPrimaryButton}
            onClose={isConfirmStep || isSuccessStep ? resetInitialStateCancellistingFlow : null}
            title={
                isConfirmStep
                    ? t('secondary:COMMON_CANCEL_LISTING')
                    : isSuccessStep
                      ? t('secondary:COMMON_CANCEL_LISTING_SUCCESS')
                      : ''
            }
            titleCss='typo-body1-semi text-colors-text-primary'
            visible={(isConfirmStep || isSuccessStep) && flowCancelListing?.isVisibleModal}
            wordings={{
                primaryButtonText: isConfirmStep ? t('secondary:COMMON_CONFIRM') : t('secondary:COMMON_CLOSE'),
                secondaryButtonText: ''
            }}
        >
            <></>
        </MainNftModal>
    )
}

export default CancelListingModal

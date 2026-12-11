import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import { TOfferActions } from '@hooks/profile/useOfferActions'

const MainNftModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'),
    { ssr: false }
)

interface ICancelOfferModalProps {
    actions: TOfferActions
    onDone: () => void
}

/** Cancel-offer confirmation and its success step. */
const CancelOfferModal = ({ actions, onDone }: ICancelOfferModalProps) => {
    const { t } = useTranslation()
    const { flowCancel, submitCancelModal, resetInitialStateCancelOfferFlow } = actions.cancel
    const detail = flowCancel?.offerDetail

    const isActive = actions.currentFlow === 'cancel'
    const isConfirmStep = isActive && flowCancel.process === 'cancel'
    const isSuccessStep = isActive && flowCancel.process === 'cancelOfferSuccess'

    const closeSuccess = () => {
        resetInitialStateCancelOfferFlow()
        onDone()
    }

    return (
        <MainNftModal
            description={detail?.collectionName}
            firstGroupItems={isConfirmStep || isSuccessStep ? [{ name: 'Quantity', value: detail?.quantity }] : []}
            image={detail?.src}
            isShowCloseButton={true}
            name={detail?.name}
            onClickPrimaryButton={isConfirmStep ? submitCancelModal : isSuccessStep ? closeSuccess : null}
            onClose={isConfirmStep ? resetInitialStateCancelOfferFlow : isSuccessStep ? closeSuccess : null}
            secondGroupItems={null}
            title={isConfirmStep ? t('secondary:COMMON_CANCEL_OFFER') : t('secondary:COMMON_CANCEL_OFFER_SUCCESS')}
            titleCss='typo-body1-semi text-colors-text-primary'
            visible={(isConfirmStep || isSuccessStep) && flowCancel.isVisibleModal}
            wordings={{
                primaryButtonText: isConfirmStep
                    ? t('secondary:COMMON_CONFIRM')
                    : isSuccessStep
                      ? t('secondary:COMMON_CLOSE')
                      : '',
                secondaryButtonText: ''
            }}
        >
            <></>
        </MainNftModal>
    )
}

export default CancelOfferModal

import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import { TOfferActions } from '@hooks/profile/useOfferActions'

import AcceptOfferModal from './AcceptOfferModal'
import CancelOfferModal from './CancelOfferModal'

const BlockConfirmationModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/BlockConfirmationModal/BlockConfirmationModal'),
    { ssr: false }
)
const LoadingModal = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/LoadingModal/LoadingModal'))
const ErrorModal = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/ErrorModal/ErrorModal'))

interface IOfferFlowModalsProps {
    actions: TOfferActions
    onAcceptDone: () => void
    onCancelDone: () => void
}

/** Every modal of the accept-offer and cancel-offer flows. */
const OfferFlowModals = ({ actions, onAcceptDone, onCancelDone }: IOfferFlowModalsProps) => {
    const { t } = useTranslation()
    const { currentFlow } = actions
    const { flowAccept, resetInitialStateAcceptOfferFlow, blockConfirmSuccessAccept } = actions.accept
    const { flowCancel, resetInitialStateCancelOfferFlow } = actions.cancel

    const resetCurrentFlow = () => {
        if (currentFlow === 'accept') resetInitialStateAcceptOfferFlow()
        if (currentFlow === 'cancel') resetInitialStateCancelOfferFlow()
    }

    const erroredFlow =
        currentFlow === 'accept' && flowAccept?.process === 'error'
            ? flowAccept
            : currentFlow === 'cancel' && flowCancel?.process === 'error'
              ? flowCancel
              : null

    const errorWordings = erroredFlow
        ? {
              title: erroredFlow.errorMessage?.title,
              description: erroredFlow.errorMessage?.message,
              buttonLabel: t('secondary:COMMON_CLOSE')
          }
        : {
              title: t('secondary:ERROR_TITLE_OCCURRED'),
              description: t('secondary:ERROR_MESSAGE_OCCURRED'),
              buttonLabel: t('secondary:COMMON_CLOSE')
          }

    return (
        <>
            <BlockConfirmationModal
                currentBlock={0}
                onClose={currentFlow === 'accept' ? blockConfirmSuccessAccept : null}
                totalBlock={6}
                visible={currentFlow === 'accept' ? flowAccept.process === 'blockConfirmation' : false}
                wordings={{ description: 'Please wait ...', title: 'Block Confirmation' }}
            >
                <></>
            </BlockConfirmationModal>
            <LoadingModal
                canCloseFromOutside={false}
                isShowCloseButton={false}
                onClose={resetCurrentFlow}
                visible={
                    (flowAccept?.process === 'loading' && flowAccept?.isVisibleModal) ||
                    (flowCancel?.process === 'loading' && flowCancel?.isVisibleModal)
                }
                wordings={{ description: 'Please wait ...', title: 'Loading' }}
            />
            <ErrorModal
                onClose={resetCurrentFlow}
                visible={
                    (flowAccept?.process === 'error' && flowAccept?.isVisibleModal) ||
                    (flowCancel?.process === 'error' && flowCancel?.isVisibleModal)
                }
                wordings={errorWordings}
            />
            <AcceptOfferModal actions={actions} onDone={onAcceptDone} />
            <CancelOfferModal actions={actions} onDone={onCancelDone} />
        </>
    )
}

export default OfferFlowModals

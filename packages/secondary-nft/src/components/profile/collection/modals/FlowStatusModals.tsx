import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import { TProfileNftActions } from '@hooks/profile/useProfileNftActions'

const LoadingModal = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/LoadingModal/LoadingModal'))
const ErrorModal = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/ErrorModal/ErrorModal'), {
    ssr: false
})

interface IFlowStatusModalsProps {
    actions: TProfileNftActions
}

/** Loading and error modals shared by every profile NFT flow. */
const FlowStatusModals = ({ actions }: IFlowStatusModalsProps) => {
    const { t } = useTranslation()
    const { currentFlow } = actions
    const { flowBuy, resetInitialStateBuyFlow } = actions.buy
    const { flowTransfer, resetInitialStateTransferFlow } = actions.transfer
    const { flowListing, resetInitialStatelistingFlow } = actions.listing
    const { flowCancelListing, resetInitialStateCancellistingFlow } = actions.cancelListing

    const resetByFlow = {
        listing: resetInitialStatelistingFlow,
        cancelListing: resetInitialStateCancellistingFlow,
        buynow: resetInitialStateBuyFlow,
        transfer: resetInitialStateTransferFlow
    }

    const resetCurrentFlow = resetByFlow[currentFlow as keyof typeof resetByFlow] ?? null
    const loadingOnClose = currentFlow === 'transfer' ? null : resetCurrentFlow

    const loadingVisible =
        currentFlow === 'listing'
            ? flowListing?.process === 'loading'
            : currentFlow === 'cancelListing'
              ? flowCancelListing?.process === 'loading'
              : currentFlow === 'buynow'
                ? flowBuy?.process === 'loading' && flowBuy?.isVisibleModal
                : currentFlow === 'transfer'
                  ? flowTransfer?.process === 'loading' && flowTransfer?.isVisibleModal
                  : null

    const erroredFlow =
        currentFlow === 'transfer' && flowTransfer.process === 'error'
            ? flowTransfer
            : currentFlow === 'listing' && flowListing?.process === 'error'
              ? flowListing
              : currentFlow === 'cancelListing' && flowCancelListing?.process === 'error'
                ? flowCancelListing
                : currentFlow === 'buynow' && flowBuy?.process === 'error'
                  ? flowBuy
                  : null

    const errorWordings = erroredFlow
        ? {
              title: erroredFlow.errorMessage?.title,
              description: erroredFlow.errorMessage?.message,
              buttonLabel: t('secondary:COMMON_CLOSE')
          }
        : {
              title: t('secondary:ERROR_SOMETHING_WRONG'),
              description: t('secondary:ERROR_OCCURRED'),
              buttonLabel: t('secondary:COMMON_CLOSE')
          }

    return (
        <>
            <LoadingModal
                canCloseFromOutside={false}
                isShowCloseButton={false}
                onClose={loadingOnClose}
                visible={loadingVisible}
                wordings={{
                    title: t('secondary:COMMON_LOADING'),
                    description: t('secondary:BLOCK_MODAL_DESCRIPTION')
                }}
            />
            <ErrorModal
                onClose={resetCurrentFlow}
                visible={
                    flowTransfer.process === 'error' ||
                    flowListing?.process === 'error' ||
                    flowCancelListing?.process === 'error' ||
                    flowBuy?.process === 'error'
                }
                wordings={errorWordings}
            />
        </>
    )
}

export default FlowStatusModals

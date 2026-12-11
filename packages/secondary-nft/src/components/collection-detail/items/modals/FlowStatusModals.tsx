import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import { type TUseCollectionDetailFlow, type useBuyNft, type useSweepFloor } from '@hooks/useCollectionDetailFlow'

const ErrorModal = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/ErrorModal/ErrorModal'), {
    ssr: false
})
const LoadingModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/LoadingModal/LoadingModal'),
    { ssr: false }
)

interface IFlowStatusModals {
    currentFlow: TUseCollectionDetailFlow
    flowBuy: ReturnType<typeof useBuyNft>['flowBuy']
    flowSweepFloor: ReturnType<typeof useSweepFloor>['flowSweepFloor']
    onCloseBuyError: () => void
    onCloseSweepError: () => void
}

/** Error and loading modals shared by the buy and sweep flows. */
const FlowStatusModals = ({ currentFlow, flowBuy, flowSweepFloor, onCloseBuyError, onCloseSweepError }: IFlowStatusModals) => {
    const { t } = useTranslation()

    const isShowing = (process: string) =>
        (flowBuy?.process === process && flowBuy?.isVisibleModal) ||
        (flowSweepFloor?.process === process && flowSweepFloor?.isVisibleModal)

    const errorSource = flowBuy?.process === 'error' ? flowBuy : flowSweepFloor

    return (
        <>
            {isShowing('error') && (
                <ErrorModal
                    onClose={currentFlow === 'flowBuy' ? onCloseBuyError : onCloseSweepError}
                    visible
                    wordings={{
                        title: errorSource?.errorMessage?.title || t('secondary:ERROR_SOMETHING_WRONG'),
                        description: errorSource?.errorMessage?.message || t('secondary:ERROR_OCCURRED'),
                        buttonLabel: t('secondary:COMMON_CLOSE')
                    }}
                />
            )}
            {isShowing('loading') && (
                <LoadingModal
                    canCloseFromOutside={false}
                    isShowCloseButton={false}
                    visible
                    wordings={{
                        description: t('secondary:BLOCK_MODAL_DESCRIPTION'),
                        title: t('secondary:COMMON_LOADING')
                    }}
                />
            )}
        </>
    )
}

export default FlowStatusModals

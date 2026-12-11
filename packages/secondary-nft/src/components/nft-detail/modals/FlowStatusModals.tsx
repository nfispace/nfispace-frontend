import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import { IFlowErrorMessage, NftFlowName } from '@hooks/nft-detail/nftDetailHelpers'

const LoadingModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/LoadingModal/LoadingModal'),
    { ssr: false }
)
const ErrorModal = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/ErrorModal/ErrorModal'), {
    ssr: false
})

interface IFlowStatus {
    state?: { process?: string; isVisibleModal?: boolean; errorMessage?: IFlowErrorMessage }
    closeError: () => void
}

interface IFlowStatusModalsProps {
    currentFlow: NftFlowName
    flows: Partial<Record<NftFlowName, IFlowStatus>>
    /** Runs before the current flow's error modal closes. */
    onErrorClose: () => void
}

/** The loading and error modals shared by every flow on the page. */
const FlowStatusModals = ({ currentFlow, flows, onErrorClose }: IFlowStatusModalsProps) => {
    const { t } = useTranslation()
    const flowList = Object.values(flows)
    const isShowing = (process: string) => flowList.some(({ state }) => state?.process === process && state?.isVisibleModal)

    const currentState = flows[currentFlow]?.state
    const errorMessage = currentState?.process === 'error' ? currentState?.errorMessage : undefined

    return (
        <>
            <LoadingModal
                canCloseFromOutside={false}
                isShowCloseButton={false}
                onClose={() => {}}
                visible={isShowing('loading')}
                wordings={{
                    description: t('secondary:BLOCK_MODAL_DESCRIPTION'),
                    title: t('secondary:COMMON_LOADING')
                }}
            />

            <ErrorModal
                onClose={() => {
                    onErrorClose()
                    flows[currentFlow]?.closeError()
                }}
                visible={isShowing('error')}
                wordings={
                    currentState?.process === 'error'
                        ? {
                              title: errorMessage?.title,
                              description: errorMessage?.message,
                              buttonLabel: t('secondary:COMMON_CLOSE')
                          }
                        : null
                }
            />
        </>
    )
}

export default FlowStatusModals

import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useSelector } from 'react-redux'

import inputPattern from '@utils/inputPattern'
import TxHashLink from '@components/profile/TxHashLink'
import { TProfileNftActions } from '@hooks/profile/useProfileNftActions'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { hideText } from '@utils/hideText'

const TransferModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/TransferModal/TransferModal'),
    { ssr: false }
)
const MainNftModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'),
    { ssr: false }
)
const Disclamer = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/Disclamer/Disclamer'))

interface ITransferFlowModalsProps {
    actions: TProfileNftActions
    onDone: () => void
}

/** Transfer form, its success modal, and the "listed NFTs cannot be transferred" disclaimer. */
const TransferFlowModals = ({ actions, onDone }: ITransferFlowModalsProps) => {
    const { t } = useTranslation()
    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const { pricePattern } = inputPattern()
    const { currentFlow, submitTransfer } = actions
    const { flowTransfer, resetInitialStateTransferFlow } = actions.transfer
    const transferDetail = flowTransfer?.transferDetail
    const transactionDetail = flowTransfer?.transactionDetail

    const closeSuccess = () => {
        resetInitialStateTransferFlow()
        onDone()
    }

    return (
        <>
            <TransferModal
                haveQuantity={currentFlow === 'transfer' && transferDetail?.nftType === 'kap1155'}
                nftDetail={{
                    collectionName: transferDetail?.collectionName,
                    isVerify: transferDetail?.isVerify,
                    name: transferDetail?.nftName,
                    src: transferDetail?.src,
                    srcType: transferDetail?.srcType,
                    ownedTotal: transferDetail?.ownedTotal
                }}
                onClose={resetInitialStateTransferFlow}
                onSubmit={submitTransfer}
                regExp={pricePattern}
                visible={flowTransfer?.isVisibleModal && flowTransfer?.process === 'transfer'}
                walletAddressCurrentUser={walletAddress}
                wordings={{
                    cancelButton: t('secondary:COMMON_CANCEL'),
                    submitButton: t('secondary:COMMON_TRANSFER'),
                    title: t('secondary:TRANSFER_NFT'),
                    transferTo: t('secondary:TRANSFER_TO'),
                    walletPlaceholder: t('secondary:TRANSFER_PLACEHOLDER'),
                    quantity: t('secondary:COMMON_QUANTITY'),
                    available: t('secondary:COMMON_AVAILABLE')
                }}
            />
            {currentFlow === 'transfer' && (
                <MainNftModal
                    description={transferDetail?.collectionName}
                    firstGroupItems={[
                        {
                            name: t('secondary:COMMON_TRANSACTION'),
                            value: (
                                <TxHashLink txHash={transactionDetail?.txHash}>
                                    {hideText(transactionDetail?.txHash, 4, 6)}
                                </TxHashLink>
                            )
                        },
                        { name: t('secondary:COMMON_FROM'), value: hideText(transactionDetail?.from, 4, 6) },
                        { name: t('secondary:COMMON_TO'), value: hideText(transactionDetail?.to, 4, 6) },
                        { name: t('secondary:COMMON_QUANTITY'), value: transferDetail?.quantity?.toString() }
                    ]}
                    image={transferDetail?.src}
                    isShowCloseButton={true}
                    name={transferDetail?.nftName}
                    onClickPrimaryButton={closeSuccess}
                    onClose={closeSuccess}
                    title={t('secondary:COMMON_TRANSFER_SUCCESS')}
                    titleCss='typo-body1-semi text-colors-text-primary'
                    visible={flowTransfer?.process === 'transferSuccessful' && flowTransfer?.isVisibleModal}
                    wordings={{ primaryButtonText: t('secondary:COMMON_CLOSE'), secondaryButtonText: '' }}
                >
                    <></>
                </MainNftModal>
            )}
            <Disclamer
                onClose={resetInitialStateTransferFlow}
                visible={flowTransfer?.process === 'disclaimer-listing'}
                wordings={{
                    close: t('secondary:COMMON_CLOSE'),
                    disclamer: t('secondary:COMMON_DISCLAIMER'),
                    detail:
                        flowTransfer?.process === 'disclaimer-listing'
                            ? t('secondary:DISCLAIMER_CANNOT_TRANSFER_LISTING')
                            : t('secondary:COMMON_SUPPORT_WEB3_WALLET')
                }}
            />
        </>
    )
}

export default TransferFlowModals

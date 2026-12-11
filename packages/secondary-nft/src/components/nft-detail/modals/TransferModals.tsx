import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useSelector } from 'react-redux'

import { NftDetail } from '@hooks/nft-detail/nftDetailHelpers'
import { TransferFlow } from '@hooks/nft-detail/useTransferFlow'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import inputPattern from '@utils/inputPattern'
import { hideText } from '@utils/text'
import { ListingServiceListingResponse } from '@services/secondary/data-contracts'

import { MODAL_TITLE_CSS } from './modalConstants'
import TransactionLink from './TransactionLink'

const Disclamer = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/Disclamer/Disclamer'), {
    ssr: false
})
const TransferModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/TransferModal/TransferModal'),
    { ssr: false }
)
const MainNftModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'),
    { ssr: false }
)

interface ITransferModalsProps {
    nftDetail: NftDetail
    transfer: TransferFlow
    ownerNftQuantity?: number
    ownerListing?: ListingServiceListingResponse
    onSubmit: (toAddress: string, quantity: number) => void
}

const TransferModals = ({ nftDetail, transfer, ownerNftQuantity, ownerListing, onSubmit }: ITransferModalsProps) => {
    const { t } = useTranslation()
    const { pricePattern } = inputPattern()
    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const { flowTransfer, visibleDisclaimer, closeDisclaimer, closeModal } = transfer

    return (
        <>
            <Disclamer
                onClose={closeDisclaimer}
                visible={visibleDisclaimer}
                wordings={{
                    close: t('secondary:COMMON_CLOSE'),
                    disclamer: t('secondary:COMMON_DISCLAIMER'),
                    detail: t('secondary:DISCLAIMER_CANNOT_TRANSFER_LISTING')
                }}
            >
                <></>
            </Disclamer>

            <TransferModal
                haveQuantity={ownerNftQuantity > 0}
                nftDetail={{
                    src: nftDetail?.image,
                    srcType: 'IMAGE',
                    name: nftDetail?.name,
                    collectionName: nftDetail?.collection_name,
                    isVerify: nftDetail?.is_official,
                    ownedTotal: ownerNftQuantity - (ownerListing?.quantity || 0),
                    nftType: nftDetail?.detail?.token_standard
                }}
                onClose={() => closeModal('transfer')}
                onSubmit={onSubmit}
                regExp={pricePattern}
                visible={flowTransfer?.process === 'transfer' && flowTransfer?.isVisibleModal}
                walletAddressCurrentUser={walletAddress}
                wordings={{
                    title: t('secondary:TRANSFER_NFT'),
                    transferTo: t('secondary:TRANSFER_TO'),
                    walletPlaceholder: 'eg. 0x2f0...3663',
                    cancelButton: t('secondary:COMMON_CANCEL'),
                    submitButton: t('secondary:COMMON_TRANSFER'),
                    quantity: t('secondary:COMMON_QUANTITY'),
                    available: t('secondary:COMMON_AVAILABLE')
                }}
            />

            <MainNftModal
                description={nftDetail?.description}
                firstGroupItems={[
                    { name: 'Transaction', value: <TransactionLink txHash={flowTransfer?.txHash} /> },
                    { name: 'From', value: hideText(walletAddress) },
                    { name: 'To', value: hideText(flowTransfer?.payload?.to) },
                    { name: 'Quantity', value: flowTransfer?.payload?.amount?.toString() }
                ]}
                image={nftDetail?.image}
                isShowCloseButton={true}
                name={nftDetail?.name}
                onClickPrimaryButton={() => closeModal('transferSuccessful')}
                title={t('secondary:COMMON_TRANSFER_SUCCESS')}
                titleCss={MODAL_TITLE_CSS}
                visible={flowTransfer?.process === 'transferSuccessful' && flowTransfer?.isVisibleModal}
                wordings={{
                    primaryButtonText: t('secondary:COMMON_CLOSE'),
                    secondaryButtonText: ''
                }}
            />
        </>
    )
}

export default TransferModals

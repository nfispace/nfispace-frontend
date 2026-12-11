import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import { type useBuyNft } from '@hooks/useCollectionDetailFlow'
import { hideText } from '@utils/text'
import { env } from '@lib/env'

const MainNftModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'),
    { ssr: false }
)
const ExternalLinkIcon = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ExternalLinkIcon/ExternalLinkIcon'),
    { ssr: false }
)

interface ICheckoutSuccessModal {
    collectionName?: string
    flowBuy: ReturnType<typeof useBuyNft>['flowBuy']
    onClickPrimaryButton: () => void
    onClose: () => void
}

const CheckoutSuccessModal = ({ collectionName, flowBuy, onClickPrimaryButton, onClose }: ICheckoutSuccessModal) => {
    const { t } = useTranslation()

    return (
        <MainNftModal
            description={collectionName}
            firstGroupItems={[
                {
                    name: t('secondary:COMMON_TRANSACTION'),
                    value: (
                        <a
                            className='typo-body3-med text-colors-text-brand flex gap-1'
                            href={`${env.EXPLORER_URL}/tx/${flowBuy?.txHash}`}
                            target='_blank'
                        >
                            {hideText(flowBuy?.txHash, 6, 4)} <ExternalLinkIcon color='var(--colors-text-brand)' size={16} />
                        </a>
                    )
                },
                {
                    name: t('secondary:COMMON_QUANTITY'),
                    value: <p className='text-colors-text-primary typo-body3-reg'>{flowBuy?.nftDetail?.listRemain}</p>
                }
            ]}
            image={flowBuy?.nftDetail?.image}
            isShowCloseButton={true}
            name={flowBuy?.nftDetail?.name}
            onClickPrimaryButton={onClickPrimaryButton}
            onClose={onClose}
            title={t('secondary:COMMON_CHECKOUT_SUCCESS')}
            titleCss='typo-body1-semi text-colors-text-primary'
            visible
            wordings={{
                primaryButtonText: t('secondary:COMMON_VIEW_MY_NFT'),
                secondaryButtonText: ''
            }}
        />
    )
}

export default CheckoutSuccessModal

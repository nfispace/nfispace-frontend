import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import TxHashLink from '@components/profile/TxHashLink'
import { multiplyFloat } from '@helpers/calculate-float-helper'
import { TOfferActions } from '@hooks/profile/useOfferActions'
import statNumber from '@utils/statNumber'
import { hideText } from '@utils/text'

const MainNftModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'),
    { ssr: false }
)

interface IAcceptOfferModalProps {
    actions: TOfferActions
    onDone: () => void
}

/** Accept-offer confirmation (price breakdown) and its success step. */
const AcceptOfferModal = ({ actions, onDone }: IAcceptOfferModalProps) => {
    const { t } = useTranslation()
    const { flowAccept, submitAcceptModal, resetInitialStateAcceptOfferFlow } = actions.accept
    const detail = flowAccept?.offerDetail

    const isActive = actions.currentFlow === 'accept'
    const isConfirmStep = isActive && flowAccept.process === 'accept'
    const isSuccessStep = isActive && flowAccept.process === 'acceptSuccessful'

    const withSymbol = (amount: string) => amount + ' ' + detail?.symbol
    const feeAmount = (percent: number) =>
        withSymbol(statNumber(multiplyFloat([detail?.offerPrice, detail?.quantity, percent / 100]), 4))
    const totalEarning = withSymbol(`${statNumber(+detail?.total || 0, 4)}`)

    const firstGroupItems = isConfirmStep
        ? [
              { name: t('secondary:COMMON_QUANTITY'), value: detail?.quantity?.toString() },
              {
                  name: t('secondary:COMMON_OFFER_PRICE'),
                  value: withSymbol(statNumber(multiplyFloat([detail?.offerPrice, detail?.quantity]), 2))
              },
              {
                  name: `${t('secondary:COMMON_PLATFORM_FEE')} ` + statNumber(detail?.platformFee) + '%',
                  value: feeAmount(detail?.platformFee)
              },
              {
                  name: `${t('secondary:COMMON_ROYALTY_FEE')} ${statNumber(detail?.royaltyFee)}%`,
                  value: feeAmount(detail?.royaltyFee)
              }
          ]
        : isSuccessStep
          ? [
                { name: 'Transaction', value: <TxHashLink txHash={detail.txHash}>{hideText(detail.txHash)}</TxHashLink> },
                { name: 'Quantity', value: detail?.quantity?.toString() }
            ]
          : []

    const secondGroupItems = isConfirmStep
        ? [
              {
                  name: t('secondary:COMMON_TOTAL_EARNING'),
                  value: totalEarning,
                  valueClassName: 'typo-body3-semi text-colors-text-primary'
              }
          ]
        : isSuccessStep
          ? [{ name: t('secondary:COMMON_TOTAL_EARNING'), value: totalEarning }]
          : []

    const closeSuccess = () => {
        resetInitialStateAcceptOfferFlow()
        onDone()
    }

    return (
        <MainNftModal
            description={detail?.collectionName}
            firstGroupItems={firstGroupItems}
            image={detail?.src}
            isShowCloseButton={true}
            name={detail?.name}
            onClickPrimaryButton={isConfirmStep ? submitAcceptModal : isSuccessStep ? closeSuccess : null}
            onClose={isConfirmStep ? resetInitialStateAcceptOfferFlow : isSuccessStep ? closeSuccess : null}
            secondGroupItems={secondGroupItems}
            title={isConfirmStep ? t('secondary:COMMON_ACCEPT_OFFER') : t('secondary:COMMON_ACCEPT_OFFER_SUCCESS')}
            titleCss='typo-body1-semi text-colors-text-primary'
            visible={(isConfirmStep || isSuccessStep) && flowAccept.isVisibleModal}
            wordings={{
                primaryButtonText: isConfirmStep
                    ? t('secondary:COMMON_ACCEPT_OFFER')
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

export default AcceptOfferModal

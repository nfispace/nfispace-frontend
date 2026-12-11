import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import PaymentTokenDropdown from '@components/PaymentTokenDropdown'
import { type IBuyerBalances } from '@hooks/collection-detail/useBuyerBalances'
import { type useBuyNft } from '@hooks/useCollectionDetailFlow'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'
import { NATIVE_SYMBOL, WRAPPED_NATIVE_SYMBOL } from '@constants/chain'
import { env } from '@lib/env'

const MainNftModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'),
    { ssr: false }
)

type TBuyFlow = ReturnType<typeof useBuyNft>

interface ICheckoutModal {
    collectionName?: string
    flowBuy: TBuyFlow['flowBuy']
    setFlowBuy: TBuyFlow['setFlowBuy']
    balances: IBuyerBalances
    onClickPrimaryButton: () => void
    onClose: () => void
}

const CheckoutModal = ({ collectionName, flowBuy, setFlowBuy, balances, onClickPrimaryButton, onClose }: ICheckoutModal) => {
    const { t } = useTranslation()
    const { nativeBalance, multiCurrencyBalance, isWeb3Wallet } = balances
    const nftDetail = flowBuy?.nftDetail

    const buyCurrency = mappingCurrency(nftDetail?.price?.currency)
    const canUseNative =
        buyCurrency === WRAPPED_NATIVE_SYMBOL && isWeb3Wallet && !!env.NFT_SPACEPORT_NATIVE_ROUTER
    const payWithNative = !!flowBuy?.payWithNative && canUseNative
    const displayCurrency = payWithNative ? NATIVE_SYMBOL : buyCurrency
    const totalPayment = Number(nftDetail?.price?.total)
    const isBalanceInsufficient = payWithNative
        ? nativeBalance < totalPayment
        : (multiCurrencyBalance?.[nftDetail?.price?.currency?.toUpperCase()] || 0) < totalPayment

    const tokenItem = {
        name: t('secondary:COMMON_TOKEN'),
        value: (
            <PaymentTokenDropdown
                label={<span className='typo-body3-med text-colors-text-primary'>{displayCurrency}</span>}
                onChange={(token) => setFlowBuy((f) => ({ ...f, payWithNative: token === NATIVE_SYMBOL }))}
                placement='bottom'
                value={payWithNative ? NATIVE_SYMBOL : WRAPPED_NATIVE_SYMBOL}
            />
        )
    }

    return (
        <MainNftModal
            containerClassName='p-spacing-4xl'
            description={collectionName}
            firstGroupItems={[
                { name: t('secondary:COMMON_QUANTITY'), value: String(nftDetail?.listRemain) },
                ...(canUseNative ? [tokenItem] : [])
            ]}
            image={nftDetail?.image}
            isBalanceInsufficient={isBalanceInsufficient}
            isShowCloseButton
            isTransform={true}
            name={nftDetail?.name}
            onClickPrimaryButton={onClickPrimaryButton}
            onClose={onClose}
            secondGroupItems={[
                {
                    name: t('secondary:COMMON_TOTAL_PAYMENT'),
                    value: `${statNumber(+nftDetail?.price?.total || 0, 4)} ${displayCurrency}`
                }
            ]}
            title={t('secondary:COMMON_CHECKOUT')}
            titleCss='typo-body1-semi text-colors-text-primary'
            visible
            wordings={{
                primaryButtonText: t('secondary:COMMON_BUY_NOW'),
                secondaryButtonText: '',
                insufficientBalanceText: t('secondary:COMMON_INSUFFICIENT_BALANCE')
            }}
        />
    )
}

export default CheckoutModal

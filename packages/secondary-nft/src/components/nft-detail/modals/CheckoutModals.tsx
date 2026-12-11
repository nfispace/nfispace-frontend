import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router'
import { useSelector } from 'react-redux'

import PaymentTokenDropdown from '@components/PaymentTokenDropdown'
import { multiplyFloat } from '@helpers/calculate-float-helper'
import { NftDetail } from '@hooks/nft-detail/nftDetailHelpers'
import { BuyFlow } from '@hooks/nft-detail/useBuyFlow'
import { useIsWeb3Wallet } from '@hooks/useIsWeb3Wallet'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'
import { NATIVE_SYMBOL, WRAPPED_NATIVE_SYMBOL } from '@constants/chain'
import { env } from '@lib/env'

import { MODAL_TITLE_CSS } from './modalConstants'
import TransactionLink from './TransactionLink'

const MainNftModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'),
    { ssr: false }
)

interface ICheckoutModalsProps {
    nftDetail: NftDetail
    buy: BuyFlow
    tokenBalances: Record<string, number>
    nativeBalance: number
    onBuy: () => void
}

const CheckoutModals = ({ nftDetail, buy, tokenBalances, nativeBalance, onBuy }: ICheckoutModalsProps) => {
    const { t } = useTranslation()
    const router = useRouter()
    const isWeb3Wallet = useIsWeb3Wallet()
    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const { flowBuy, currentListingForBuy: listing, setPayWithNative, closeModal } = buy

    const totalPrice = Number(listing?.price) * Number(listing?.remain)
    // Native-priced listings are stored in the wrapped native token
    const listingCurrency = mappingCurrency(listing?.currency)
    const canUseNative =
        listingCurrency === WRAPPED_NATIVE_SYMBOL && isWeb3Wallet && !!env.NFT_SPACEPORT_GATEWAY
    const payWithNative = !!flowBuy?.payWithNative && canUseNative
    const displayCurrency = payWithNative ? NATIVE_SYMBOL : listingCurrency
    const isBalanceInsufficient = payWithNative
        ? nativeBalance < totalPrice
        : tokenBalances?.[listing?.currency?.toUpperCase()] < totalPrice

    const paymentTokenItem = {
        name: t('secondary:COMMON_TOKEN'),
        value: (
            <PaymentTokenDropdown
                label={<span className='typo-body3-med text-colors-text-primary'>{displayCurrency}</span>}
                onChange={(token) => setPayWithNative(token === NATIVE_SYMBOL)}
                placement='bottom'
                value={payWithNative ? NATIVE_SYMBOL : WRAPPED_NATIVE_SYMBOL}
            />
        )
    }

    return (
        <>
            <MainNftModal
                description={nftDetail?.collection_name}
                firstGroupItems={[
                    { name: t('secondary:COMMON_QUANTITY'), value: listing?.remain?.toString() || '0' },
                    ...(canUseNative ? [paymentTokenItem] : [])
                ]}
                image={nftDetail?.image}
                isBalanceInsufficient={isBalanceInsufficient}
                isShowCloseButton
                name={nftDetail?.name}
                onClickPrimaryButton={onBuy}
                onClose={() => closeModal('checkout')}
                secondGroupItems={[
                    {
                        name: 'Total payment',
                        value: `${statNumber(multiplyFloat([listing?.price, listing?.remain]), 4)} ${displayCurrency}`
                    }
                ]}
                title={t('secondary:COMMON_CHECKOUT')}
                titleCss={MODAL_TITLE_CSS}
                visible={flowBuy?.process === 'checkout' && flowBuy?.isVisibleModal}
                wordings={{
                    primaryButtonText: t('secondary:COMMON_BUY_NOW'),
                    secondaryButtonText: '',
                    insufficientBalanceText: t('secondary:COMMON_INSUFFICIENT_BALANCE')
                }}
            />

            <MainNftModal
                description={nftDetail?.collection_name}
                firstGroupItems={[
                    { name: 'Transaction', value: <TransactionLink txHash={flowBuy?.txHash} /> },
                    { name: t('secondary:COMMON_QUANTITY'), value: `${flowBuy?.payload?.quantity || 0}` }
                ]}
                image={nftDetail?.image}
                isShowCloseButton={true}
                name={nftDetail?.name}
                onClickPrimaryButton={() => {
                    closeModal('checkoutSuccessful')
                    router.replace(`/profile/${walletAddress}`)
                }}
                onClose={() => closeModal('checkoutSuccessful')}
                title={t('secondary:COMMON_CHECKOUT_SUCCESS')}
                titleCss={MODAL_TITLE_CSS}
                visible={flowBuy?.process === 'checkoutSuccessful' && flowBuy?.isVisibleModal}
                wordings={{
                    primaryButtonText: t('secondary:COMMON_VIEW_MY_NFT'),
                    secondaryButtonText: ''
                }}
            />
        </>
    )
}

export default CheckoutModals

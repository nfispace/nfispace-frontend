import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useSelector } from 'react-redux'

import { IMainNftData } from '@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'

import PaymentTokenDropdown from '@components/PaymentTokenDropdown'
import TxHashLink from '@components/profile/TxHashLink'
import { TProfileNftActions } from '@hooks/profile/useProfileNftActions'
import { useIsWeb3Wallet } from '@hooks/useIsWeb3Wallet'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { hideText } from '@utils/hideText'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'
import { NATIVE_SYMBOL, WRAPPED_NATIVE_SYMBOL } from '@constants/chain'
import { env } from '@lib/env'

const MainNftModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainNftModal/MainNftModal'),
    { ssr: false }
)

interface ICheckoutModalProps {
    actions: TProfileNftActions
    onDone: () => void
}

/** Buy-now checkout and its success step, including the native/wrapped-native token choice. */
const CheckoutModal = ({ actions, onDone }: ICheckoutModalProps) => {
    const { t } = useTranslation()
    const isWeb3Wallet = useIsWeb3Wallet()
    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const { currentFlow, multiCurrencyBalance, nativeBalance } = actions
    const { flowBuy, submitCheckoutModal, resetInitialStateBuyFlow, setPayWithNative } = actions.buy

    if (currentFlow !== 'buynow') return null

    const isCheckoutStep = flowBuy?.process === 'checkout'
    const isSuccessStep = flowBuy?.process === 'checkoutSuccess'
    const price = flowBuy?.nftDetail?.price

    const totalPrice = Number(price?.total) || 0
    const listingCurrency = mappingCurrency(price?.currency)
    // Paying with the native coin goes through the native router, which only handles wrapped-native listings.
    const canUseNative =
        listingCurrency === WRAPPED_NATIVE_SYMBOL && isWeb3Wallet && !!env.NFT_SPACEPORT_NATIVE_ROUTER
    const payWithNative = !!flowBuy?.payWithNative && canUseNative
    const displayCurrency = payWithNative ? NATIVE_SYMBOL : listingCurrency
    const isBalanceInsufficient = payWithNative
        ? nativeBalance < totalPrice
        : (multiCurrencyBalance?.[price?.currency?.toUpperCase()] || 0) < totalPrice

    const quantityItem: IMainNftData = { name: t('secondary:COMMON_QUANTITY'), value: flowBuy?.nftDetail?.listRemain?.toString() }

    const tokenItems: IMainNftData[] = canUseNative
        ? [
              {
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
          ]
        : []

    const firstGroupItems: IMainNftData[] = isCheckoutStep
        ? [quantityItem, ...tokenItems]
        : isSuccessStep
          ? [
                {
                    name: t('secondary:COMMON_TRANSACTION'),
                    value: <TxHashLink txHash={flowBuy?.txHash}>{hideText(flowBuy?.txHash, 4, 6)}</TxHashLink>
                },
                quantityItem
            ]
          : null

    const close = () => {
        resetInitialStateBuyFlow()
        onDone()
    }

    return (
        <MainNftModal
            description={flowBuy?.collectionName}
            firstGroupItems={firstGroupItems}
            image={flowBuy?.nftDetail?.image}
            isBalanceInsufficient={isBalanceInsufficient}
            isShowCloseButton={isCheckoutStep || isSuccessStep ? true : null}
            name={flowBuy.nftDetail?.name}
            onClickPrimaryButton={
                isCheckoutStep
                    ? submitCheckoutModal
                    : isSuccessStep
                      ? () => {
                            document.location.href = `/profile/${walletAddress}`
                        }
                      : null
            }
            onClose={isCheckoutStep || isSuccessStep ? close : null}
            secondGroupItems={
                isCheckoutStep
                    ? [
                          {
                              name: t('secondary:COMMON_TOTAL_PAYMENT'),
                              value: `${statNumber(totalPrice, 4)} ${displayCurrency}`,
                              valueClassName: 'typo-body3-semi text-colors-text-primary'
                          }
                      ]
                    : null
            }
            title={isCheckoutStep ? t('secondary:COMMON_CHECKOUT') : isSuccessStep ? t('secondary:COMMON_CHECKOUT_SUCCESS') : ''}
            titleCss='typo-body1-semi text-colors-text-primary'
            visible={(isSuccessStep || isCheckoutStep) && flowBuy?.isVisibleModal}
            wordings={{
                primaryButtonText: isCheckoutStep ? t('secondary:COMMON_BUY_NOW') : t('secondary:COMMON_VIEW_MY_NFT'),
                secondaryButtonText: '',
                insufficientBalanceText: t('secondary:COMMON_INSUFFICIENT_BALANCE')
            }}
        >
            <></>
        </MainNftModal>
    )
}

export default CheckoutModal

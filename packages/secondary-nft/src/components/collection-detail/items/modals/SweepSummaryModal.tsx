import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useMemo } from 'react'

import { type ISweepFloorSummaryRow } from '@marketplace/secondary-nft-uikit/src/components/organisms/SweepFloorSummaryModal/SweepFloorSummaryModal'

import { type NftServiceNftResponse } from '@services/secondary/data-contracts'
import PaymentTokenDropdown from '@components/PaymentTokenDropdown'
import { type IBuyerBalances } from '@hooks/collection-detail/useBuyerBalances'
import useEstimateMultiCurrency from '@hooks/useEstimateMultiCurrency'
import { NATIVE_SYMBOL, WRAPPED_NATIVE_SYMBOL } from '@constants/chain'
import { env } from '@lib/env'

const SweepFloorSummaryModal = dynamic(
    () =>
        import('@marketplace/secondary-nft-uikit/src/components/organisms/SweepFloorSummaryModal/SweepFloorSummaryModal').then(
            (mod) => mod.SweepFloorSummaryModal
        ),
    { ssr: false }
)

interface ISweepSummaryModal {
    selectedNfts: NftServiceNftResponse[]
    totalPrice: number | string
    sweepCurrency: string
    payWithNativeRequested?: boolean
    balances: IBuyerBalances
    onClose: () => void
    onSubmit: (listIds: string[], totalPrice: number) => void
    onChangePayWithNative: (payWithNative: boolean) => void
}

const SweepSummaryModal = ({
    selectedNfts,
    totalPrice: rawTotalPrice,
    sweepCurrency,
    payWithNativeRequested,
    balances,
    onClose,
    onSubmit,
    onChangePayWithNative
}: ISweepSummaryModal) => {
    const { t } = useTranslation()
    const { convertCurrencyToUSD } = useEstimateMultiCurrency()
    const { nativeBalance, multiCurrencyBalance, isWeb3Wallet } = balances

    const totalPrice = Number(rawTotalPrice)
    const isWrappedNativeSweep = sweepCurrency?.toUpperCase() === WRAPPED_NATIVE_SYMBOL
    const canUseNative = isWrappedNativeSweep && isWeb3Wallet && !!env.NFT_SPACEPORT_GATEWAY
    const payWithNative = !!payWithNativeRequested && canUseNative
    const isBalanceInsufficient = payWithNative
        ? nativeBalance < totalPrice
        : (multiCurrencyBalance?.[sweepCurrency.toUpperCase()] || 0) < totalPrice

    const nftList = useMemo(
        () =>
            selectedNfts?.map(
                (nft) =>
                    ({
                        name: nft?.name,
                        image: nft?.image,
                        price: {
                            price: nft?.price?.price,
                            currency: nft?.price?.price_currency,
                            usd: convertCurrencyToUSD(nft?.price?.price, nft?.price?.price_currency) || null
                        }
                    }) as unknown as ISweepFloorSummaryRow
            ),
        [selectedNfts]
    )

    return (
        <SweepFloorSummaryModal
            isBalanceInsufficient={isBalanceInsufficient}
            nftList={nftList}
            onClose={onClose}
            onSubmit={() =>
                onSubmit(
                    selectedNfts?.map((nft) => nft?.list_id),
                    totalPrice
                )
            }
            termAndConditionLink='/terms'
            title={t('secondary:COMMON_SUMMARY')}
            total={{
                price: totalPrice,
                currency: payWithNative ? NATIVE_SYMBOL : sweepCurrency
            }}
            totalSelector={
                canUseNative ? (
                    <PaymentTokenDropdown
                        label={
                            <p className='typo-body2-semi text-colors-text-secondary'>
                                {`${totalPrice} ${payWithNative ? NATIVE_SYMBOL : sweepCurrency?.toUpperCase()}`}
                            </p>
                        }
                        onChange={(token) => onChangePayWithNative(token === NATIVE_SYMBOL)}
                        placement='bottom'
                        value={payWithNative ? NATIVE_SYMBOL : WRAPPED_NATIVE_SYMBOL}
                    />
                ) : undefined
            }
            visible
            wordings={{
                agree: t('secondary:COMMON_CONDITION_AGREE'),
                buy: t('secondary:COMMON_BUY'),
                cancel: t('secondary:COMMON_CANCEL'),
                floorPrice: t('secondary:COMMON_FLOOR_PRICE_LOWERCASE'),
                insufficientBalance: t('secondary:COMMON_INSUFFICIENT_BALANCE'),
                items: t('secondary:COMMON_ITEMS'),
                total: t('secondary:COMMON_TOTAL')
            }}
        />
    )
}

export default SweepSummaryModal

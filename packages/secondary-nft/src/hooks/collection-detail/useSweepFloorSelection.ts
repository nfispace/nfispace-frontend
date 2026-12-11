import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { type ICurrency } from '@marketplace/secondary-nft-uikit/src/components/molecules/SweepDropdown/SweepDropdown'

import {
    type CurrencyApiResponseCurrency,
    type NftServiceNftResponse
} from '@services/secondary/data-contracts'
import { plusFloat } from '@helpers/calculate-float-helper'
import { WRAPPED_NATIVE_SYMBOL } from '@constants/chain'

interface IUseSweepFloorSelection {
    nfts?: NftServiceNftResponse[]
    currencyListData: CurrencyApiResponseCurrency[]
    walletAddress?: string
    /** Currency of the applied filter, used as the fallback when no listed NFT has a price. */
    filterCurrency?: string
}

const toSweepCurrency = (c: CurrencyApiResponseCurrency): ICurrency => ({
    id: c?.id,
    icon: c?.currency_image,
    symbol: c?.symbol
})

/**
 * Currencies the reader can sweep in: those of priced NFTs on the page they do not own.
 * Falls back to the single `fallbackSymbol` currency when there are none.
 */
const buildSweepCurrencyList = (
    nfts: NftServiceNftResponse[] | undefined,
    currencyListData: CurrencyApiResponseCurrency[],
    isOwnedByViewer: (nft: NftServiceNftResponse) => boolean,
    fallbackSymbol: string
): ICurrency[] => {
    const availableCurrencyMap: Record<string, boolean> = {}
    nfts?.forEach((nft) => {
        if (!isOwnedByViewer(nft) && nft?.price) {
            availableCurrencyMap[nft?.price?.price_currency] = true
        }
    })
    const availableList = currencyListData?.filter((c) => availableCurrencyMap[c?.symbol])
    const list = availableList?.length === 0 ? [currencyListData?.find((c) => c?.symbol === fallbackSymbol)] : availableList
    return list?.map(toSweepCurrency)
}

/** Prefers the wrapped native token when any sweepable NFT is priced in it. */
const pickDefaultSweepCurrency = (
    nfts: NftServiceNftResponse[] | undefined,
    sweepCurrencyList: ICurrency[],
    isOwnedByViewer: (nft: NftServiceNftResponse) => boolean
) => {
    const hasWrappedNative = (nfts || []).some(
        (nft) => nft?.price && !isOwnedByViewer(nft) && nft?.price?.price_currency === WRAPPED_NATIVE_SYMBOL
    )
    return hasWrappedNative ? WRAPPED_NATIVE_SYMBOL : sweepCurrencyList?.[0]?.symbol
}

/** Sweep floor footer state: chosen currency, how many NFTs to sweep, and the resulting selection. */
export const useSweepFloorSelection = ({ nfts, currencyListData, walletAddress, filterCurrency }: IUseSweepFloorSelection) => {
    const [sweepAmount, setSweepAmount] = useState<number>(0)
    const [sweepCurrency, setSweepCurrency] = useState<string>(WRAPPED_NATIVE_SYMBOL)
    const nftListTopRef = useRef<HTMLDivElement>(null)

    const isOwnedByViewer = useCallback(
        (nft: NftServiceNftResponse) =>
            nft?.listings?.some((listing) => listing?.from?.toLowerCase() === walletAddress?.toLowerCase()),
        [walletAddress]
    )

    const resetSweepFloorFooter = useCallback(() => {
        setTimeout(() => {
            nftListTopRef?.current?.scrollIntoView({ behavior: 'smooth', inline: 'start' })
        }, 100)

        const fallbackSymbol = filterCurrency === 'All' || !filterCurrency ? WRAPPED_NATIVE_SYMBOL : filterCurrency
        const list = buildSweepCurrencyList(nfts, currencyListData, isOwnedByViewer, fallbackSymbol)
        setSweepCurrency(pickDefaultSweepCurrency(nfts, list, isOwnedByViewer))
        setSweepAmount(0)
    }, [nfts])

    useEffect(() => {
        resetSweepFloorFooter()
    }, [resetSweepFloorFooter])

    const sweepCurrencyList = useMemo(
        () => buildSweepCurrencyList(nfts, currencyListData, isOwnedByViewer, sweepCurrency),
        [nfts, sweepCurrency]
    )

    // Pick the default currency once, the first time the list has entries
    const hasPickedDefaultCurrency = useRef(false)
    useEffect(() => {
        if (sweepCurrencyList?.length > 0 && !hasPickedDefaultCurrency.current) {
            setSweepCurrency(pickDefaultSweepCurrency(nfts, sweepCurrencyList, isOwnedByViewer))
            hasPickedDefaultCurrency.current = true
        }
    }, [sweepCurrencyList])

    const sweepNfts = useMemo(() => {
        const candidates =
            nfts?.filter(
                (nft) =>
                    nft?.price &&
                    nft?.price?.price_currency?.toLowerCase() === sweepCurrency?.toLowerCase() &&
                    !isOwnedByViewer(nft)
            ) || []
        const selected = (sweepAmount === 0 ? candidates.slice(0, 1) : candidates.slice(0, sweepAmount)) || []

        return {
            selected,
            maxSweep: candidates.length,
            totalPrice: plusFloat(selected.map((nft) => nft?.price?.price))
        }
    }, [nfts, sweepAmount, sweepCurrency, isOwnedByViewer])

    const sweepNftIds = useMemo(() => sweepNfts.selected.map((nft) => nft.id), [sweepNfts])

    const selectSweepCurrency = (currency: ICurrency) => {
        setSweepCurrency(currency?.symbol)
        setSweepAmount(0)
    }

    return {
        nftListTopRef,
        isOwnedByViewer,
        sweepAmount,
        setSweepAmount,
        sweepCurrency,
        selectSweepCurrency,
        sweepCurrencyList,
        sweepNfts,
        sweepNftIds,
        resetSweepFloorFooter
    }
}

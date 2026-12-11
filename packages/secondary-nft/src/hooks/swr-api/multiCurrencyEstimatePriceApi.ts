import useSWR from 'swr'

import { CurrencyApiResponseCurrency } from '@services/secondary/data-contracts'
import { api } from '@lib/api'

interface IMultiCurrencyEstimatePriceCoinGeckoResDto {
    id: string
    name: string
    symbol: string
    usd_value: number
    thb_value: number
    price_change_percentage_24h: number
    volume_24h_usd: number
    available_supply: number
    total_supply: number
    market_cap_usd: number
    last_updated: string
    source: string
}

interface IMultiCurrencyEstimatePriceNFIResDto {
    base_token_price_quote_token: string
    quote_token_price_base_token: string
    pair_address: string
    base_token: string
    base_token_address: string
    quote_token: string
    quote_token_address: string
    symbol: string
    usd_value: string
    source: string
}

export interface IMultiCurrencyEstimatePriceResDto {
    symbol: string
    usd_value: number
}

type ApiResponseItem = IMultiCurrencyEstimatePriceNFIResDto | IMultiCurrencyEstimatePriceCoinGeckoResDto

function processData(data: ApiResponseItem, symbol: string) {
    const usdValue = data.usd_value

    if (typeof usdValue === 'string') {
        const usdValueString = parseFloat(usdValue)
        return {
            symbol: symbol,
            usd_value: usdValueString
        }
    } else if (typeof usdValue === 'number') {
        return {
            symbol: symbol,
            usd_value: usdValue
        }
    } else {
        return {
            symbol: null,
            usd_value: null
        }
    }
}

/** Each currency's own price feed (`currency_link`, a third-party URL). A feed that fails yields null for that currency. */
const fetchCurrencyPrices = (currencies: CurrencyApiResponseCurrency[]) =>
    Promise.all(
        currencies.map(async (currency) => {
            if (!currency.currency_link) return null
            try {
                const data = await api.get<ApiResponseItem[]>(currency.currency_link, { auth: false, unwrap: false })
                return processData(data?.[0], currency.symbol ?? '')
            } catch {
                return null
            }
        })
    )

export const useEstimateMultiCurrencyPriceApi = (currencyListData: CurrencyApiResponseCurrency[] | undefined) => {
    const {
        data: dataEstimatePrice,
        isLoading: isLoadingEstimatePrice,
        error: errorEstimatePrice,
        mutate: mutateEstimatePrice
    } = useSWR(
        currencyListData ? (['currency-prices', currencyListData] as const) : null,
        ([, currencies]) => fetchCurrencyPrices(currencies),
        {
            revalidateIfStale: false,
            revalidateOnReconnect: false,
            refreshInterval: 900000 // 15 minutes
        }
    )

    return { dataEstimatePrice, isLoadingEstimatePrice, errorEstimatePrice, mutateEstimatePrice }
}

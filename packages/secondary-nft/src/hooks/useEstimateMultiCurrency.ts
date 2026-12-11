import { useSelector } from 'react-redux'

import { multiplyFloat } from '@helpers/calculate-float-helper'
import { appSelectorMultiCurrencyEstimatePrice } from '@redux/slice/price/multiCurrencyEstimatePriceSlice'
import statNumber from '@utils/statNumber'

const useEstimateMultiCurrency = () => {
    const multiCurrency = useSelector(appSelectorMultiCurrencyEstimatePrice)

    const convertCurrencyToUSD = (amount: number, symbol: string) => {
        const newSymbol = symbol?.toUpperCase()
        const getValue = multiCurrency?.multiCurrencyEstimatePrice?.[newSymbol]
        if (getValue && amount && symbol) {
            const convertedUSD = statNumber(multiplyFloat([amount, getValue?.usd_value]))
            return convertedUSD
        } else {
            return undefined
        }
    }

    return {
        convertCurrencyToUSD,
        multiCurrency
    }
}

export default useEstimateMultiCurrency

import { useEffect } from 'react'
import { useDispatch } from 'react-redux'

import { useCurrencyList } from '@hooks/swr-api/currencyApi'
import { useEstimateMultiCurrencyPriceApi } from '@hooks/swr-api/multiCurrencyEstimatePriceApi'
import { setMultiCurrencyEstimatePrice } from '@redux/slice/price/multiCurrencyEstimatePriceSlice'
import { setAllCurrencyAddress } from '@redux/slice/token-address/multiCurrencyAddressSlice'

const MultiCurrencyEstimatePriceProvider = () => {
    const dispatch = useDispatch()
    const { data: currencyListData } = useCurrencyList()
    const { dataEstimatePrice } = useEstimateMultiCurrencyPriceApi(currencyListData)

    useEffect(() => {
        if (currencyListData?.length > 0) {
            let addresses = {}
            currencyListData?.forEach((data) => {
                addresses = { ...addresses, [data?.symbol]: data?.contract_address }
            })
            dispatch(setAllCurrencyAddress(addresses))
        }
    }, [currencyListData])

    useEffect(() => {
        if (dataEstimatePrice) {
            const dataEstimatePriceWithKeys = dataEstimatePrice?.map((currency) => {
                if (currency) {
                    return {
                        [`${currency?.symbol?.toUpperCase()}`]: currency
                    }
                }
            })

            const formattedDataEstimatePriceWithKeys = Object.assign({}, ...dataEstimatePriceWithKeys)

            dispatch(setMultiCurrencyEstimatePrice(formattedDataEstimatePriceWithKeys || {}))
        }
    }, [dataEstimatePrice])

    return <></>
}

export default MultiCurrencyEstimatePriceProvider

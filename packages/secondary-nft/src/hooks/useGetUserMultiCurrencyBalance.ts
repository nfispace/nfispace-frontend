import isEmpty from 'lodash/isEmpty'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { appSelectorMultiCurrencyBalance, setAllCurrencyBalance } from '@redux/slice/balance/multiCurrencyBalanceSlice'
import { useAppDispatch } from '@redux/store'
import { CurrencyApiResponseCurrency } from '@services/secondary/data-contracts'

import { useMultiCurrencyContract } from './contract/multi-currency/useMultiCurrencyContract'
import { useCurrencyList } from './swr-api/currencyApi'

interface IToken {
    symbol: string
    contract_address: string
}

const useGetUserMultiCurrencyBalance = () => {
    const dispatch = useAppDispatch()
    const { onRequest: onRequestGetBalance } = useMultiCurrencyContract()
    const { multiCurrencyBalance } = useSelector(appSelectorMultiCurrencyBalance)
    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const { data: currencyListData } = useCurrencyList()
    const [tokens, setTokens] = useState<IToken[]>([])
    // Balances are read from the chain only once a caller asks, not by every component that
    // merely displays them. Each request bumps this, so asking twice reads twice.
    const [refreshCount, setRefreshCount] = useState(0)

    /** Re-read the given tokens' balances, or every listed currency's when none are given. */
    const mutateMultiCurrencyUserBalance = (tokens?: IToken[]) => {
        setTokens(tokens?.length > 0 ? tokens : [])
        setRefreshCount((count) => count + 1)
    }

    useEffect(() => {
        if (isEmpty(multiCurrencyBalance)) {
            const balance = JSON.parse(localStorage.getItem('multiCurrencyBalance'))
            if (!isEmpty(balance)) {
                dispatch(setAllCurrencyBalance(balance))
            }
        } else {
            localStorage.setItem('multiCurrencyBalance', JSON.stringify(multiCurrencyBalance))
        }
    }, [multiCurrencyBalance])

    useEffect(() => {
        ;(async () => {
            if (refreshCount > 0 && walletAddress && (tokens?.length > 0 || currencyListData?.length > 0)) {
                const balance = await getBalance(tokens?.length > 0 ? tokens : currencyListData)
                dispatch(setAllCurrencyBalance(balance))
            }
        })()
    }, [walletAddress, currencyListData, tokens, refreshCount])

    const getBalance = async (tokens: CurrencyApiResponseCurrency[] | IToken[]) => {
        const balance = await Promise.all(
            tokens?.map(async (currency) => {
                const balance = await onRequestGetBalance({ walletAddress, tokenAddress: currency?.contract_address })
                const balanceWithKey = {
                    [currency?.symbol?.toUpperCase()]: +balance || 0
                }
                return balanceWithKey
            })
        )

        let formattedBalance = Object.assign({}, ...balance) // Turn array into an object first
        formattedBalance = { ...multiCurrencyBalance, ...formattedBalance } // Then concat it with old data
        return formattedBalance
    }

    return { multiCurrencyBalance, mutateMultiCurrencyUserBalance, currencyListData }
}

export default useGetUserMultiCurrencyBalance

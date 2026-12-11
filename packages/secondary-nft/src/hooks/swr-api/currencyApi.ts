import useSWR from 'swr'

import { CurrencyApiAPIGetCurrencyListResponse } from '@services/secondary/data-contracts'
import { api } from '@lib/api'

/** Payment currencies. One shared cache entry for the whole app. */
export const useCurrencyList = () =>
    useSWR('/currency/list', (path: string) =>
        api.get<CurrencyApiAPIGetCurrencyListResponse>(path, { auth: false }).then((data) => data?.currencies)
    )

import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import { IMultiCurrencyEstimatePriceResDto } from '@hooks/swr-api/multiCurrencyEstimatePriceApi'
import { RootState } from '@redux/store'

const initialState: { multiCurrencyEstimatePrice: Record<string, IMultiCurrencyEstimatePriceResDto> } = {
    multiCurrencyEstimatePrice: {}
}

const multiCurrencyEstimatePrice = createSlice({
    name: 'multiCurrencyEstimatePrice',
    initialState,
    reducers: {
        setMultiCurrencyEstimatePrice(state, action: PayloadAction<Record<string, IMultiCurrencyEstimatePriceResDto>>) {
            state.multiCurrencyEstimatePrice = action.payload
        }
    }
})

export const { setMultiCurrencyEstimatePrice } = multiCurrencyEstimatePrice.actions
export const appSelectorMultiCurrencyEstimatePrice = (state: RootState) => state.multiCurrencyEstimatePrice
export default multiCurrencyEstimatePrice.reducer

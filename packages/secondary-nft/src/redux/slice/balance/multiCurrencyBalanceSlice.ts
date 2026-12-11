import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import { RootState } from '@redux/store'

const initialState: { multiCurrencyBalance: Record<string, number> } = {
    multiCurrencyBalance: {}
}

const multiCurrencyBalanceSlice = createSlice({
    name: 'multiCurrencyBalance',
    initialState,
    reducers: {
        setAllCurrencyBalance(state, action: PayloadAction<Record<string, number>>) {
            state.multiCurrencyBalance = action.payload
        },
        clearAllCurrencyBalance(state) {
            state.multiCurrencyBalance = {}
        }
    }
})

export const { setAllCurrencyBalance, clearAllCurrencyBalance } = multiCurrencyBalanceSlice.actions
export const appSelectorMultiCurrencyBalance = (state: RootState) => state.multiCurrencyBalance
export default multiCurrencyBalanceSlice.reducer

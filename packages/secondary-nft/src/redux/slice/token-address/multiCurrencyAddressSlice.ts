import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import { RootState } from '@redux/store'

const initialState: { multiCurrencyAddress: Record<string, string> } = {
    multiCurrencyAddress: {}
}

const multiCurrencyAddressSlice = createSlice({
    name: 'multiCurrencyAddress',
    initialState,
    reducers: {
        setAllCurrencyAddress(state, action: PayloadAction<Record<string, string>>) {
            state.multiCurrencyAddress = action.payload
        }
    }
})

export const { setAllCurrencyAddress } = multiCurrencyAddressSlice.actions
export const appSelectorMultiCurrencyAddress = (state: RootState) => state.multiCurrencyAddress
export default multiCurrencyAddressSlice.reducer

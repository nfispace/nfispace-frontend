import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

import { RootState } from '@redux/store'

export interface connectWalletFlowState {
    walletType?: 'okx' | 'metamask' | 'rabby' | 'walletconnect'
    flow?: 'loading' | 'cancel'
}

const initialState = {
    walletType: null,
    flow: null
} satisfies connectWalletFlowState as connectWalletFlowState

const connectWalletFlowSlice = createSlice({
    name: 'connectWalletFlow',
    initialState,
    reducers: {
        updateConnectWalletData(state, action: PayloadAction<connectWalletFlowState>) {
            state.walletType = action?.payload?.walletType || state.walletType
            state.flow = action?.payload?.flow
        }
    }
})
export const { updateConnectWalletData } = connectWalletFlowSlice.actions
export const appConnectWalletFlow = (state: RootState) => state.connectWalletFlowReducer
export default connectWalletFlowSlice.reducer

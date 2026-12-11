import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

import { RootState } from '@redux/store'
import { LoginTypeEnum } from '@utils/get-login-info'

interface authenicationDataState {
    walletAddress: string
    loginType: LoginTypeEnum
    isLoggedIn: boolean
    isLoading: boolean
    profileImage: string
}

const initialState = {
    walletAddress: null,
    loginType: null,
    isLoggedIn: false,
    isLoading: true,
    profileImage: null
} satisfies authenicationDataState as authenicationDataState

const authenicationDataSlice = createSlice({
    name: 'authenicationData',
    initialState,
    reducers: {
        updateAuthData(state, action: PayloadAction<authenicationDataState>) {
            state.walletAddress = action.payload?.walletAddress
            state.loginType = action.payload?.loginType
            state.isLoggedIn = action.payload?.isLoggedIn
            state.isLoading = action.payload?.isLoading
            state.profileImage = action.payload?.profileImage
        },
        updateLogOutAuthData(state) {
            state.walletAddress = null
            state.loginType = null
            state.isLoggedIn = false
            state.isLoading = false
            state.profileImage = null
        }
    }
})

export const { updateAuthData, updateLogOutAuthData } = authenicationDataSlice.actions
export const appSelectorAuthenicationData = (state: RootState) => state.authenicationDataReducer
export default authenicationDataSlice.reducer

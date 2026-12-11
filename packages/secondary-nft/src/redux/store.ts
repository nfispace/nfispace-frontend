import { configureStore } from '@reduxjs/toolkit'
import { useDispatch } from 'react-redux'

import authenicationDataReducer from './slice/auth/authenicationDataSlice'
import connectWalletFlowReducer from './slice/auth/connectWalletFlowSlice'
import selectWalletModalReducer from './slice/auth/selectWalletModalSlice'
import multiCurrencyBalanceReducer from './slice/balance/multiCurrencyBalanceSlice'
import nftDropReducer from './slice/nft-drop/nftDropSlice'
import nftProfilesReducer from './slice/nft-profile/nftProfileSlice'
import multiCurrencyEstimatePriceSliceReducer from './slice/price/multiCurrencyEstimatePriceSlice'
import toastNotificationReducer from './slice/toast/notificationSlice'
import multiCurrencyAddressReducer from './slice/token-address/multiCurrencyAddressSlice'

export const store = configureStore({
    reducer: {
        authenicationDataReducer: authenicationDataReducer,
        selectWalletModalReducer: selectWalletModalReducer,
        connectWalletFlowReducer: connectWalletFlowReducer,
        toastReducer: toastNotificationReducer,
        multiCurrencyEstimatePrice: multiCurrencyEstimatePriceSliceReducer,
        multiCurrencyBalance: multiCurrencyBalanceReducer,
        multiCurrencyAddress: multiCurrencyAddressReducer,
        nftProfilesReducer: nftProfilesReducer,
        nftDropReducer: nftDropReducer
    }
})

// create and export typed-hooks in file
export type RootState = ReturnType<typeof store.getState>
type AppDispatch = typeof store.dispatch
export const useAppDispatch = () => useDispatch<AppDispatch>()

/* eslint-disable import/no-unresolved */
/* eslint-disable import/named */
import { PayloadAction, createSlice } from '@reduxjs/toolkit'

import { IToastProps } from '@marketplace/secondary-nft-uikit/src/components/atoms/Toast/Toast'

import { RootState } from '@redux/store'

interface IToastNotificationState {
    id: string
    context: string
    type: 'success' | 'warning' | 'delete'
    dataTestID: IToastProps['dataTestID']
}

interface IToastNotificationItems {
    toastNotificationItems: IToastNotificationState[]
}

const initialState: IToastNotificationItems = { toastNotificationItems: [] } as IToastNotificationItems

const toastNotificationSlice = createSlice({
    name: 'toast',
    initialState,
    reducers: {
        removeToastItem(state, actions: PayloadAction<string>) {
            state.toastNotificationItems = state.toastNotificationItems.filter((i) => i.id !== actions.payload)
        },
        setToastNotificationItems(state, action: PayloadAction<IToastNotificationState[]>) {
            state.toastNotificationItems = action.payload
        },
        // Add this new reducer for adding single toasts
        addToastItem(state, action: PayloadAction<IToastNotificationState>) {
            state.toastNotificationItems.push(action.payload) // RTK allows "mutations" like this
        }
    }
})
export const { removeToastItem, addToastItem } = toastNotificationSlice.actions
export const appSelectorToast = (state: RootState) => state.toastReducer.toastNotificationItems
export default toastNotificationSlice.reducer

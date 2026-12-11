import { createSlice } from '@reduxjs/toolkit'

import { RootState } from '@redux/store'

interface selectWalletModalState {
    open: boolean
}

const initialState = { open: false } satisfies selectWalletModalState as selectWalletModalState

const selectWalletModalSlice = createSlice({
    name: 'selectWalletModal',
    initialState,
    reducers: {
        toggleModal(state) {
            state.open = !state.open
        },
        closeModal(state) {
            state.open = false
        },
        openModal(state) {
            state.open = true
        }
    }
})
export const { toggleModal, closeModal, openModal } = selectWalletModalSlice.actions
export const appSelectorWalletModal = (state: RootState) => state.selectWalletModalReducer
export default selectWalletModalSlice.reducer

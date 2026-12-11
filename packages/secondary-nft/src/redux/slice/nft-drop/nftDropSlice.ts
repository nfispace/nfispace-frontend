import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

import { IDropStatusProps } from '@marketplace/secondary-nft-uikit/src/components/molecules/DropStatus/DropStatus'

import { multiplyFloat } from '@helpers/calculate-float-helper'
import { RootState } from '@redux/store'
import { TFormattedNftDropServiceNftDropResponse } from '@services/secondary/types'

export type TLiveDropEventRound = TFormattedNftDropServiceNftDropResponse['drop_event_round'][0] & {
    total_minting_price: number
    minting_amount: number
    remaining: number
    is_eligible: boolean
}

const initialState: {
    liveDropEventRound: TLiveDropEventRound
    dropStatus: IDropStatusProps['dropStatus']
} = {
    liveDropEventRound: null,
    dropStatus: null
}

const nftDropSlice = createSlice({
    name: 'nftDrop',
    initialState,
    reducers: {
        setLiveDropEventRound(state, action: PayloadAction<TLiveDropEventRound>) {
            state.liveDropEventRound = action.payload
        },
        clearLiveDropEventRound(state) {
            state.liveDropEventRound = null
        },
        updateMintingAmount(state, action: PayloadAction<number>) {
            if (state.liveDropEventRound) {
                state.liveDropEventRound.minting_amount = action.payload
                state.liveDropEventRound.total_minting_price =
                    multiplyFloat([state?.liveDropEventRound.minting_price?.price, action.payload]) || 0
            }
        },
        setDropStatus(state, action: PayloadAction<IDropStatusProps['dropStatus']>) {
            state.dropStatus = action.payload
        }
    }
})

export const { setLiveDropEventRound, clearLiveDropEventRound, updateMintingAmount, setDropStatus } = nftDropSlice.actions
export const appSelectorNftDrop = (state: RootState) => state.nftDropReducer
export default nftDropSlice.reducer

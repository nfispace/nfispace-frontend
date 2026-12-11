import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

import { IProfileBatchItem } from '@redux/slice/nft-profile/types'
import { RootState } from '@redux/store'

const initialState: { profiles: Record<string, IProfileBatchItem> } = {
    profiles: {}
}

const nftProfileSlideSlice = createSlice({
    name: 'nftProfiles',
    initialState,
    reducers: {
        setNftProfiles(state, action: PayloadAction<Record<string, IProfileBatchItem>>) {
            state.profiles = action.payload
        }
    }
})

export const appSelectorNftProfiles = (state: RootState) => state.nftProfilesReducer
export default nftProfileSlideSlice.reducer

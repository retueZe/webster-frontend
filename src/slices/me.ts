import type { Me } from '@/domain'
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export const meSlice = createSlice({
    name: 'me',
    initialState: {
        value: null as Me | null,
    },
    reducers: {
        set: (state, {payload}: PayloadAction<Me>) => {
            state.value = payload
        },
    },
    selectors: {
        select: state => state.value,
    },
})

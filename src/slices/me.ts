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
        addHookUrl: (state, {payload}: PayloadAction<string>) => {
            state.value?.hookUrls.push(payload)
        },
        removeHookUrl: (state, {payload}: PayloadAction<number>) => {
            state.value?.hookUrls.splice(payload, 1)
        },
    },
    selectors: {
        select: state => state.value,
    },
})

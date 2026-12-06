import { combineSlices, configureStore } from '@reduxjs/toolkit'
import { meSlice } from './slices/me'

export type Store = ReturnType<typeof createStore>

export function createStore() {
    const reducer = combineSlices(meSlice)
    return configureStore({reducer})
}

import { combineSlices, configureStore, type Store } from '@reduxjs/toolkit'
import { meSlice } from './slices/me'

export function createStore(): Store {
    const reducer = combineSlices(meSlice)
    return configureStore({reducer})
}

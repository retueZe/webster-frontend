import type { Me } from '@/domain'
import { meSlice } from '@/slices'
import { useApiCallback } from './hooks'

export function useGetMe() {
    return useApiCallback('GET', '/me', meSlice.actions.set)
}
export function usePutMe() {
    return useApiCallback<Me, Me>('PUT', '/me', meSlice.actions.set)
}
export function useBroadcastMe() {
    return useApiCallback('POST', '/me:broadcast')
}

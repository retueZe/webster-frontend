import type { Me } from '@/domain'
import type { ApiResult } from '@/kernel'

export async function getMe(signal?: AbortSignal): Promise<ApiResult<Me>> {
    const response = await fetch(`${window.API_URL}/me`, {signal})
    return await response.json()
}
export async function putMe(me: Me, signal?: AbortSignal): Promise<ApiResult<void>> {
    const response = await fetch(`${window.API_URL}/me`, {
        method: 'PUT',
        body: JSON.stringify({hookUrls: me.hookUrls}),
        signal,
    })
    return await response.json()
}
export async function broadcastMe(signal?: AbortSignal): Promise<ApiResult<void>> {
    const response = await fetch(`${window.API_URL}/me:broadcast`, {
        method: 'POST',
        signal,
    })
    return await response.json()
}

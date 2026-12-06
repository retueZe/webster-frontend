import type { ApiResult } from '@/kernel'
import type { UnknownAction } from '@reduxjs/toolkit'
import { useCallback } from 'react'
import { useDispatch } from 'react-redux'

export type ApiCallbackInput<B> = ([B] extends [void] ? {body?: undefined} : {body: B}) & {signal?: AbortSignal}
export type ApiCallbackArgs<B> = [B] extends [void] ? [input?: ApiCallbackInput<B>] : [input: ApiCallbackInput<B>]

export function useApiCallback<B = void, R = unknown>(
    method: string,
    path: string,
    createAction?: (data: R) => UnknownAction,
) {
    const dispatch = useDispatch()
    return useCallback(async (...[input]: ApiCallbackArgs<B>): Promise<boolean> => {
        const {body, signal} = input ?? {}
        const hasBody = body !== undefined
        try {
            const response = await fetch(`${window.API_URL}${path}`, {
                method,
                headers: hasBody ? {'Content-Type': 'application/json'} : undefined,
                body: hasBody ? JSON.stringify(body) : undefined,
                signal,
            })
            const result: ApiResult<R> = await response.json()
            if (!result.success) throw new Error(result.error)
            if (createAction) dispatch(createAction(result.data))
            return true
        } catch (error) {
            console.error(error)
            return false
        }
    }, [method, path, createAction, dispatch])
}

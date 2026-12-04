export type ApiResult<T> =
    | SuccessfulApiResult<T>
    | FailedApiResult
export interface SuccessfulApiResult<T> {
    success: true
    data: T
}
export interface FailedApiResult {
    success: false
    error: string
}

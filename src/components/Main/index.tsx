import { broadcastMe, getMe } from '@/api'
import { meSlice } from '@/slices'
import { useCallback, useEffect, useMemo, useRef, type FC } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import './index.sass'
import { HookUrl } from './HookUrl'

export const Main: FC = () => {
    const me = useSelector(meSlice.selectors.select)
    const dispatch = useDispatch()

    const addHookUrlInputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (me) return
        const ctl = new AbortController()
        getMe(ctl.signal).then(result => {
            if (result.success) {
                dispatch(meSlice.actions.set(result.data))
            } else {
                console.error(result.error)
            }
        })
        return () => {
            ctl.abort()
        }
    }, [dispatch, me])

    const handleBroadcastButtonClick = useCallback(() => {
        broadcastMe().then(result => {
            if (result.success) return
            console.error(result.error)
        })
    }, [])

    const handleAddButtonClick = useCallback(() => {
        const input = addHookUrlInputRef.current
        if (!input) return
        dispatch(meSlice.actions.addHookUrl(input.value))
    }, [dispatch])

    const handleRemove = useCallback((index: number) => {
        dispatch(meSlice.actions.removeHookUrl(index))
    }, [dispatch])

    const hookUrls = useMemo(() => me?.hookUrls ?? [], [me?.hookUrls])

    return (
        <div className='main'>
            <div onClick={handleBroadcastButtonClick}>Broadcast</div>
            <div>
                <div>
                    {hookUrls.map((url, i) => (
                        <HookUrl key={i} index={i} url={url} onRemove={handleRemove} />
                    ))}
                    <div>
                        <input ref={addHookUrlInputRef} placeholder='Enter a URL...'/>
                        <div onClick={handleAddButtonClick}>Add</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

import { broadcastMe, getMe, putMe } from '@/api'
import { meSlice } from '@/slices'
import { useCallback, useEffect, useMemo, useRef, useState, type FC } from 'react'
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
        }).catch(console.error)
        return () => {
            ctl.abort()
        }
    }, [dispatch, me])

    const handleBroadcastButtonClick = useCallback(() => {
        broadcastMe().then(result => {
            if (result.success) return
            console.error(result.error)
        }).catch(console.error)
    }, [])

    const [isSaving, setIsSaving] = useState(false)

    const handleSave = useCallback(async (hookUrls: string[]): Promise<boolean> => {
        setIsSaving(true)
        try {
            const result = await putMe({hookUrls})
            if (!result.success) {
                console.error(result.error)
                return false
            }
            dispatch(meSlice.actions.set(result.data))
            return true
        } catch (error) {
            console.error(error)
            return false
        } finally {
            setIsSaving(false)
        }
    }, [dispatch])

    const handleAddButtonClick = useCallback(async () => {
        const input = addHookUrlInputRef.current
        if (!input || !me) return
        const url = input.value.trim()
        if (!url) return
        if (await handleSave([...me.hookUrls, url])) {
            input.value = ''
        }
    }, [me, handleSave])

    const handleRemove = useCallback((index: number) => {
        if (!me) return
        handleSave(me.hookUrls.filter((_, i) => i !== index))
    }, [me, handleSave])

    const hookUrls = useMemo(() => me?.hookUrls ?? [], [me?.hookUrls])

    return (
        <div className='main'>
            <button type='button' className='main__broadcast' onClick={handleBroadcastButtonClick}>Broadcast</button>
            <div className='main__hooks'>
                <div className='main__hook-list'>
                    {hookUrls.map((url, i) => (
                        <HookUrl key={i} index={i} url={url} isDisabled={isSaving} onRemove={handleRemove} />
                    ))}
                    <div className='main__add'>
                        <input ref={addHookUrlInputRef} className='main__add-input' placeholder='Enter a URL...'/>
                        <button type='button' className='main__add-button' disabled={isSaving || !me} onClick={handleAddButtonClick}>Add</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

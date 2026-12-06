import { useBroadcastMe, useGetMe, usePutMe } from '@/api'
import { meSlice } from '@/slices'
import { useCallback, useEffect, useMemo, useRef, useState, type FC } from 'react'
import { useSelector } from 'react-redux'
import './index.sass'
import { HookUrl } from './HookUrl'

export const Main: FC = () => {
    const me = useSelector(meSlice.selectors.select)

    const addHookUrlInputRef = useRef<HTMLInputElement>(null)

    const onGetMe = useGetMe()
    const onPutMe = usePutMe()
    const onBroadcastMe = useBroadcastMe()

    useEffect(() => {
        if (me) return
        const ctl = new AbortController()
        onGetMe({signal: ctl.signal})
        return () => {
            ctl.abort()
        }
    }, [me, onGetMe])

    const handleBroadcastButtonClick = useCallback(() => {
        onBroadcastMe()
    }, [onBroadcastMe])

    const [isSaving, setIsSaving] = useState(false)

    const handleSave = useCallback(async (hookUrls: string[]): Promise<boolean> => {
        setIsSaving(true)
        try {
            return await onPutMe({body: {hookUrls}})
        } finally {
            setIsSaving(false)
        }
    }, [onPutMe])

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

import { useCallback, type FC } from 'react'
import './index.sass'

export type HookUrlProps = {
    index: number
    url: string
    isDisabled?: boolean
    onRemove: (index: number) => void
}

export const HookUrl: FC<HookUrlProps> = ({
    index,
    url,
    isDisabled,
    onRemove,
}) => {
    const handleRemoveButtonClick = useCallback(() => {
        onRemove(index)
    }, [index, onRemove])

    return (
        <div className='main-hook-url'>
            <div className='main-hook-url__url'>{url}</div>
            <button type='button' className='main-hook-url__remove' aria-label='Remove' disabled={isDisabled} onClick={handleRemoveButtonClick}>X</button>
        </div>
    )
}

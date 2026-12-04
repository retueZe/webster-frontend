import { useCallback, type FC } from 'react'

export type HookUrlProps = {
    index: number
    url: string
    onRemove: (index: number) => void
}

export const HookUrl: FC<HookUrlProps> = ({
    index,
    url,
    onRemove,
}) => {
    const handleRemoveButtonClick = useCallback(() => {
        onRemove(index)
    }, [index, onRemove])

    return (
        <div className='main-hook-url'>
            <div>{url}</div>
            <div onClick={handleRemoveButtonClick}>X</div>
        </div>
    )
}

import { CloseIcon } from '../Icons/CloseIcon'
export interface ITagButtonProps {
    context: string
    onClose: () => void
    containerClassName?: string
}

const TagButton = (props: ITagButtonProps) => {
    const { context, onClose, containerClassName } = props

    return (
        <div
            className={`typo-body3-med flex h-fit w-max items-center justify-center gap-spacing-md rounded-full bg-colors-background-tertiary px-spacing-xl py-spacing-md text-colors-text-primary ${containerClassName}`}
        >
            <p>{context}</p>
            <button
                className='cursor-pointer'
                onClick={(e) => {
                    e?.preventDefault()
                    onClose()
                }}
            >
                <CloseIcon size={8} />
            </button>
        </div>
    )
}

export default TagButton

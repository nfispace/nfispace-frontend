import { useEffect, useState } from 'react'

export interface IMainOverlayPopup {
    children?: JSX.Element | JSX.Element[]
    visible?: boolean

    onClose?: () => void
    className?: string
}

export const MainOverlayPopup = (props: IMainOverlayPopup) => {
    const { children, visible = true, onClose, className } = props
    const [isOpen, setIsOpen] = useState(false)
    const [isFadeOut, setIsFadeOut] = useState(false)

    useEffect(() => {
        if (!visible) {
            setIsFadeOut(true)
            setTimeout(() => {
                setIsOpen(false)
            }, 200)
        } else {
            setIsOpen(true)
            setIsFadeOut(false)
        }
    }, [visible])

    return (
        <div
            className={`${
                isFadeOut ? 'stop-fade animate-fadeOutModal' : ''
            } fixed left-0 top-0 z-[999] h-full w-full bg-black bg-opacity-[0.5] ${className ? className : ''} ${
                !isOpen ? 'hidden' : ''
            }`}
            onClick={() => {
                onClose && onClose()
            }}
        >
            <div className='relative flex h-full items-center justify-center'>{children}</div>
        </div>
    )
}

export default MainOverlayPopup

import { useEffect, useState } from 'react'

import { DeleteToastIcon } from '../Icons/DeleteToastIcon'
import { SuccessToastIcon } from '../Icons/SuccessToastIcon'
import { WarningToastIcon } from '../Icons/WarningToastIcon'

export interface IToastProps {
    type: 'success' | 'warning' | 'delete'
    context: string
    isOpen: boolean
    onClose: () => void
    key?: string
    dataTestID?: {
        toast: string
    }
}

const Toast = (props: IToastProps) => {
    const { key, context, type, isOpen, onClose, dataTestID } = props

    const [icon, setIcon] = useState<React.JSX.Element>()
    const [fadeOut, setFadeOut] = useState(false)

    const filterIconByType = () => {
        switch (type) {
            case 'success':
                return <SuccessToastIcon size={24} />
            case 'warning':
                return <WarningToastIcon size={24} />
            case 'delete':
                return <DeleteToastIcon size={24} />
            default:
                return <WarningToastIcon size={24} />
        }
    }

    useEffect(() => {
        if (type) {
            const component = filterIconByType()
            setIcon(component)
        }
    }, [type])

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => {
                setFadeOut(true)
            }, 3000)
            return () => {
                setFadeOut(true)
            }
        }
    }, [isOpen])

    useEffect(() => {
        if (fadeOut) {
            setTimeout(() => {
                onClose()
            }, 200)
            return () => {
                onClose()
            }
        }
    }, [fadeOut])

    return (
        <div
            className={`stop-fade flex h-10 w-max max-w-[254px] items-center justify-center gap-spacing-md rounded-radius-md bg-colors-background-tertiary px-spacing-xl py-spacing-md shadow-md mobile:max-w-72 ${
                fadeOut && 'animate-toast-fade'
            }`}
            data-testid={dataTestID?.toast}
            key={key}
        >
            <div className='min-w-6 max-w-6'>{icon}</div>
            <p className='typo-body2-med truncate text-colors-text-primary'>{context}</p>
        </div>
    )
}

export default Toast

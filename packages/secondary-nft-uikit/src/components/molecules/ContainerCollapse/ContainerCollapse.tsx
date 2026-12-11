import { useState } from 'react'

import { ChevronDownIcon } from '../../atoms/Icons/ChevronDownIcon'
import { ChevronUpIcon } from '../../atoms/Icons/ChevronUpIcon'
import { NoDataIcon } from '../../atoms/Icons/NoDataIcon'

export interface IContainerCollapsesProps {
    wordings: { title: string; empty: string }
    iconTitle: JSX.Element
    isEmpty?: boolean
    isShow: boolean
    children: JSX.Element | undefined
    isBorder?: boolean
    chevronSize?: number
    chevronColor?: string
    containerClassName?: string
}

const ContainerCollapse = (props: IContainerCollapsesProps) => {
    const {
        wordings,
        isEmpty,
        isShow = true,
        children,
        iconTitle,
        isBorder = true,
        chevronSize = 16,
        chevronColor = 'var(--colors-text-on-brand)',
        containerClassName,
    } = props

    const [show, setShow] = useState(isShow)

    const handleCollapse = () => {
        setShow(!show)
    }

    return (
        <div
            className={`flex h-max w-full flex-col rounded-radius-2xl bg-colors-component-buttons-secondary-foreground-hover p-6 transition-all ease-in-out ${containerClassName}`}
        >
            <div
                className='flex h-6 w-full cursor-pointer flex-row items-center gap-4'
                data-testid='container'
                onClick={handleCollapse}
            >
                <div className='flex h-6 w-full flex-row items-center justify-center gap-spacing-md'>
                    {iconTitle && iconTitle}
                    <div className='typo-body2-semi w-full text-colors-text-primary'>{wordings.title}</div>
                </div>
                <div className={`${show ? `hidden` : `block`}`}>
                    <ChevronDownIcon color={chevronColor} size={chevronSize} />
                </div>
                <div className={`${show ? `block` : `hidden`}`}>
                    <ChevronUpIcon color={chevronColor} size={chevronSize} />
                </div>
            </div>
            <div
                className={`w-full border-colors-border-primary transition-all ${show ? `m-0` : `m-0`} ${
                    isBorder && show ? 'mt-4 border-t' : ''
                }`}
            ></div>
            {isEmpty && (
                <div
                    className={`w-full overflow-hidden transition-all ease-in-out ${
                        show ? `mt-4 flex h-max flex-col p-spacing-xl` : `h-0 p-0`
                    }  items-center justify-center gap-spacing-xl`}
                >
                    <NoDataIcon size={80} />
                    <div className='typo-body2-semi text-colors-text-primary'>{wordings.empty}</div>
                </div>
            )}
            {children && !isEmpty && (
                <div className={`w-full flex-wrap transition-all ease-in-out ${show ? `mt-4 h-max` : 'h-0'}`}>
                    {show ? children : null}
                </div>
            )}
        </div>
    )
}

export default ContainerCollapse

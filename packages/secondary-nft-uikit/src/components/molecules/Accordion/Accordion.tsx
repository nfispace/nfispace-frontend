import { faChevronDown, faChevronUp } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useState } from 'react'

export interface IAccordion {
    isShow: boolean
    label: string | JSX.Element
    rightText?: string
    labelClass?: string
    caption?: string
    children: JSX.Element
    isBorder?: boolean
    arrowColor?: string
    arrowSize?: number
    containerClass?: string
    labelContainer?: string
}

export const Accordion = (props: IAccordion) => {
    const {
        isShow = true,
        children,
        arrowSize = 12,
        label,
        labelClass,
        rightText,
        isBorder = true,
        caption,
        containerClass,
        labelContainer,
    } = props

    const [show, setShow] = useState(isShow)

    const handleCollapse = () => {
        setShow(!show)
    }
    return (
        <div className={`flex w-full flex-col rounded-xl transition-all ${containerClass}`} data-testid='accordion'>
            <div
                className={`${
                    show ? (isBorder ? 'mb-4' : 'mb-0') : 'mb-0'
                } flex cursor-pointer items-center justify-between transition-all ease-in-out`}
                onClick={handleCollapse}
            >
                <div className={`flex grow flex-col ${labelContainer}`}>
                    <span className={labelClass ? labelClass : `typo-body2-semi text-colors-text-primary`}>{label}</span>
                    {caption && show && <span className={`text-sm text-gray-400`}>{caption}</span>}
                </div>

                <div className={`flex shrink-0 cursor-pointer items-center justify-start gap-4 transition ease-in-out`}>
                    {rightText && <p className='typo-body3-semi text-colors-text-primary'>{rightText}</p>}
                    {show ? (
                        <FontAwesomeIcon
                            className='text-colors-text-secondary'
                            fontWeight={900}
                            icon={faChevronUp}
                            width={arrowSize}
                        />
                    ) : (
                        <FontAwesomeIcon
                            className='text-colors-text-secondary'
                            fontWeight={900}
                            icon={faChevronDown}
                            width={arrowSize}
                        />
                    )}
                </div>
            </div>
            <div className={`w-full ${show ? (isBorder ? ' border-b' : '') : ''}`}></div>
            <div className={`w-full flex-wrap transition-all ${show ? 'pt-4' : ' min-h-0'}`}>{show ? children : null}</div>
        </div>
    )
}

export default Accordion

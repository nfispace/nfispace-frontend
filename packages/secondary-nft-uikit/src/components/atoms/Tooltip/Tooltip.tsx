import { forwardRef, useState } from 'react'

export enum ITooltipPosition {
    TOP = 'TOP',
    BOTTOM = 'BOTTOM',
    RIGHT = 'RIGHT',
}

export interface ITooltipProps {
    content: JSX.Element | string
    children: JSX.Element | string
    position?: ITooltipPosition
    width?: string
    containerClassName?: string
    pointerClassName?: string
    contentClassName?: string
}

const Tooltip = forwardRef<HTMLDivElement, ITooltipProps>(function Tooltip(props, ref) {
    const { content, children, position, width, containerClassName, pointerClassName, contentClassName } = props
    const [isHover, setHover] = useState(false)

    const SetPosition = () => {
        switch (position) {
            case ITooltipPosition.BOTTOM:
                return (
                    <div className={`relative flex w-full flex-col items-center justify-center gap-1`}>
                        <div
                            className={`stop-fade absolute -bottom-12 ${isHover ? '' : 'hidden'} flex h-max ${
                                width ? width : 'w-max'
                            } items-center justify-center gap-spacing-md rounded-lg bg-colors-background-tertiary px-spacing-xl py-spacing-md shadow-shadow-md drop-shadow-md`}
                            ref={ref}
                        >
                            <div className={`typo-body3-med z-10 text-colors-text-primary ${contentClassName}`}>{content}</div>
                            <div className='absolute -top-[4px] -z-0 h-4 w-4 rotate-45 rounded-sm bg-colors-background-tertiary' />
                        </div>

                        <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
                            {children}
                        </div>
                    </div>
                )
            case ITooltipPosition.RIGHT:
                return (
                    <div className={`relative flex w-full flex-col items-center justify-center gap-1`}>
                        <div
                            className={`stop-fade absolute ${containerClassName && containerClassName} -right-[15rem] ${
                                isHover ? '' : 'hidden'
                            } flex h-max ${
                                width ? width : 'w-max'
                            } items-center justify-center gap-spacing-md rounded-lg bg-colors-background-tertiary px-spacing-xl py-spacing-md shadow-shadow-md drop-shadow-md`}
                            ref={ref}
                        >
                            <div className={`typo-body3-med z-10 text-colors-text-primary ${contentClassName}`}>{content}</div>
                            <div
                                className={`absolute ${
                                    pointerClassName && pointerClassName
                                } -left-[4px] -z-0 h-4 w-4 rotate-45 rounded-sm bg-colors-background-tertiary`}
                            />
                        </div>

                        <div onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
                            {children}
                        </div>
                    </div>
                )
            default:
                return (
                    <div className={`relative flex w-fit flex-col items-center justify-center gap-1`}>
                        <div
                            className={`stop-fade absolute ${containerClassName && containerClassName} bottom-8 z-50 ${
                                isHover ? '' : 'hidden'
                            } ${
                                width ? width : 'w-max'
                            } flex h-max items-center justify-center gap-spacing-md rounded-lg bg-colors-background-tertiary px-spacing-xl py-spacing-md shadow-shadow-md drop-shadow-md`}
                            ref={ref}
                        >
                            <div className={`typo-body3-med z-10 text-colors-text-primary ${contentClassName}`}>{content}</div>
                            <div className='absolute -bottom-[2px] -z-0 h-4 w-4 rotate-45 rounded-sm bg-colors-background-tertiary' />
                        </div>

                        <div className='w-full' onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
                            {children}
                        </div>
                    </div>
                )
        }
    }

    return <SetPosition />
})

export default Tooltip

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

export enum ITooltipPosition {
    TOP = 'top',
    BOTTOM = 'bottom',
    RIGHT = 'right',
    LEFT = 'left',
}

export interface ITooltipProps {
    content: JSX.Element | string
    children: JSX.Element | string
    position?: ITooltipPosition
    dataTestID?: {
        container: string
    }
}

const TooltipGlobal = (props: ITooltipProps) => {
    const { children, content, position, dataTestID } = props

    const isVisibleRef = useRef(false)
    const tooltipRef = useRef<any>()
    const triggerRef = useRef<any>()
    const [topOffset, setTopOffset] = useState(0)

    const showTooltip = () => {
        isVisibleRef.current = true
        if (tooltipRef.current) {
            tooltipRef.current.style.display = 'block'

            // Position the tooltip after making it visible
            setTimeout(() => {
                if (tooltipRef.current && triggerRef.current) {
                    const tooltip = tooltipRef.current
                    const trigger = triggerRef.current
                    const triggerRect = trigger.getBoundingClientRect()

                    // Reset position to allow proper measurement
                    tooltip.style.top = '0px'
                    tooltip.style.left = '0px'

                    const tooltipRect = tooltip.getBoundingClientRect()

                    let top,
                        left,
                        originalLeft = 0,
                        modifiedLeft = 0

                    switch (position) {
                        case 'top':
                            top = triggerRect.top - tooltipRect.height - 0
                            left = triggerRect.left + (triggerRect.width - tooltipRect.width) / 2
                            break
                        case 'bottom':
                            top = triggerRect.bottom + 8
                            left = triggerRect.left + (triggerRect.width - tooltipRect.width) / 2
                            break
                        case 'left':
                            top = triggerRect.top + (triggerRect.height - tooltipRect.height) / 2
                            left = triggerRect.left - tooltipRect.width - 8
                            break
                        case 'right':
                            top = triggerRect.top + (triggerRect.height - tooltipRect.height) / 2
                            left = triggerRect.right + 8
                            break
                        default:
                            top = triggerRect.top - tooltipRect.height - 8
                            left = triggerRect.left + (triggerRect.width - tooltipRect.width) / 2
                    }

                    originalLeft = left

                    // Ensure tooltip stays within viewport
                    if (left < 10) left = 10
                    if (left + tooltipRect.width > window.innerWidth - 10) {
                        left = window.innerWidth - tooltipRect.width - 10
                    }
                    if (top < 10) top = triggerRect.bottom + 8 // Flip to bottom if off-screen at top
                    if (top + tooltipRect.height > window.innerHeight - 10) {
                        top = triggerRect.top - tooltipRect.height - 8 // Flip to top if off-screen at bottom
                    }

                    modifiedLeft = left

                    const diffLeft = Math.abs(modifiedLeft - originalLeft)

                    setTopOffset(diffLeft)

                    tooltip.style.top = `${top}px`
                    tooltip.style.left = `${left}px`
                }
            }, 0)
        }
    }

    const hideTooltip = () => {
        isVisibleRef.current = false
        if (tooltipRef.current) {
            tooltipRef.current.style.display = 'none'
        }
    }

    // Create a portal container for the tooltip
    const portalRef = useRef<HTMLDivElement>()

    useEffect(() => {
        // Create portal container
        if (typeof document !== 'undefined') {
            const portalRoot = document.createElement('div')
            portalRoot.setAttribute('id', 'tooltip-portal-root')
            document.body.appendChild(portalRoot)
            portalRef.current = portalRoot

            // Cleanup on unmount
            return () => {
                if (portalRef.current && document.body.contains(portalRef.current)) {
                    document.body.removeChild(portalRef.current)
                }
            }
        }
    }, [])

    useEffect(() => {
        window.addEventListener('scroll', hideTooltip)

        return () => {
            window.removeEventListener('scroll', hideTooltip)
        }
    }, [])

    return (
        <div className='relative inline-block'>
            <div
                onBlur={hideTooltip}
                onFocus={showTooltip}
                onMouseEnter={showTooltip}
                onMouseLeave={hideTooltip}
                ref={triggerRef}
            >
                {children}
            </div>

            {typeof document !== 'undefined' &&
                portalRef.current &&
                content &&
                createPortal(
                    <div
                        className={`typo-small-med fixed z-[9999] w-[179px] rounded-lg bg-colors-background-secondary px-spacing-lg py-spacing-md text-center text-colors-text-primary shadow-[0px_2px_5px_0px_#1B1C1B14]`}
                        data-testid={dataTestID?.container}
                        ref={tooltipRef}
                        role='tooltip'
                        style={{ display: 'none' }}
                    >
                        {content}
                        {/* Triangle pointer */}
                        <div
                            className={`absolute z-[9999] h-2 w-2 transform bg-colors-background-secondary`}
                            style={{
                                ...(position === 'top' && {
                                    bottom: 0,
                                    left: '50%',
                                    marginBottom: '-0.25rem',
                                    transform: `translateX(calc(-50% + ${topOffset}px)) rotate(45deg)`,
                                }),
                                ...(position === 'bottom' && {
                                    left: '50%',
                                    top: 0,
                                    marginTop: '-0.25rem',
                                    transform: 'translateX(-50%) rotate(45deg)',
                                }),
                                ...(position === 'left' && {
                                    right: 0,
                                    top: '50%',
                                    marginRight: '-0.25rem',
                                    transform: 'translateY(-50%) rotate(45deg)',
                                }),
                                ...(position !== 'top' &&
                                    position !== 'bottom' &&
                                    position !== 'left' && {
                                        left: 0,
                                        top: '50%',
                                        marginLeft: '-0.25rem',
                                        transform: 'translateY(-50%) rotate(45deg)',
                                    }),
                            }}
                        />
                    </div>,
                    portalRef.current,
                )}
        </div>
    )
}

export default TooltipGlobal

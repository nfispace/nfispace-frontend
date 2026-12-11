import { useEffect, useRef, useState } from 'react'

import { SweepInput } from '../SweepInput/SweepInput'

export interface ISweepSlide {
    enabled: boolean
    numberSweep: number
    maxProgress: number
    onProgressChange: (progress: number) => void
    onIncreaseNumber: () => void
    onDecreaseNumber: () => void
}

export const SweepSlide = (props: ISweepSlide) => {
    const { enabled, numberSweep, onProgressChange, onIncreaseNumber, onDecreaseNumber, maxProgress } = props

    const [width, setWidth] = useState(0)
    const [isDragging, setIsDragging] = useState(false)
    const progressBarRef = useRef<HTMLDivElement | null>(null)
    const pointerRef = useRef<HTMLDivElement | null>(null)

    useEffect(() => {
        if (maxProgress > 0) {
            const percentage = (numberSweep / maxProgress) * 100
            setWidth(percentage > 100 ? 100 : percentage < 0 ? 0 : percentage)
        } else {
            setWidth(0)
        }
    }, [numberSweep, maxProgress])

    const handleMouseMove = (e: MouseEvent) => {
        const clientX = e.clientX
        if (isDragging && progressBarRef.current) {
            const rect = progressBarRef.current.getBoundingClientRect()
            let newProgress = ((clientX - rect.left) / rect.width) * maxProgress
            newProgress = Math.round(Math.min(maxProgress, Math.max(0, newProgress))) // Round to the nearest step
            const percentage = (newProgress / maxProgress) * 100 // percentage width of progress bar ref

            setWidth((prevWidth) => {
                if (percentage !== prevWidth) {
                    if (onProgressChange) {
                        onProgressChange(newProgress)
                    }
                    return percentage
                } else {
                    return prevWidth
                }
            })
        }
    }

    const handleMouseUp = () => {
        setIsDragging(false)
    }

    const handleTouchMove = (e: TouchEvent) => {
        e.preventDefault()
        const touch = e.touches[0]
        const { clientX } = touch
        if (isDragging && progressBarRef.current) {
            const rect = progressBarRef.current.getBoundingClientRect()
            let newProgress = ((clientX - rect.left) / rect.width) * maxProgress
            newProgress = Math.round(Math.min(maxProgress, Math.max(0, newProgress))) // Round to the nearest step
            const percentage = (newProgress / maxProgress) * 100 // percentage width of progress bar ref

            setWidth((prevWidth) => {
                if (percentage !== prevWidth) {
                    if (onProgressChange) {
                        onProgressChange(newProgress)
                    }
                    return percentage
                } else {
                    return prevWidth
                }
            })
        }
    }

    useEffect(() => {
        if (isDragging) {
            // Mouse events
            document.addEventListener('mousemove', handleMouseMove)
            document.addEventListener('mouseup', handleMouseUp)

            // Touch events
            document.addEventListener('touchmove', handleTouchMove, { passive: false })
            document.addEventListener('touchend', handleMouseUp)
        }

        return () => {
            // Clean up mouse events
            document.removeEventListener('mousemove', handleMouseMove)
            document.removeEventListener('mouseup', handleMouseUp)

            // Clean up touch events
            document.removeEventListener('touchmove', handleTouchMove)
            document.removeEventListener('touchend', handleMouseUp)
        }
    }, [isDragging])

    return (
        <div className='flex h-10 w-max gap-4 rounded-full border border-[#303130] bg-[#1B1C1B] px-spacing-xl py-spacing-md mobile:w-full'>
            <div className='relative flex h-6 w-[275px] items-center justify-center mobile:w-full tablet:w-[128px]'>
                {/* progress line */}
                <div
                    className='relative h-1.5 w-[275px] overflow-hidden rounded-radius-full bg-gray-800 mobile:w-full tablet:w-[128px]'
                    ref={progressBarRef}
                >
                    <div className={`absolute h-1.5 bg-[#00CC66]`} style={{ width: `${width}%` }}></div>
                </div>
                <div
                    className={`${
                        enabled ? `cursor-grab border-colors-border-brand` : `border-colors-border-disabled`
                    } absolute top-1/2 h-4 w-4 -translate-y-1/2 select-none rounded-full border-[3px] bg-gray-800 shadow-shadow-md`}
                    onMouseDown={(e) => {
                        if (enabled) {
                            setIsDragging(true)
                            e.stopPropagation()
                        }
                    }}
                    onTouchStart={(e) => {
                        if (enabled) {
                            setIsDragging(true)
                            e.stopPropagation()
                        }
                    }}
                    ref={pointerRef}
                    style={{
                        left:
                            width === 0
                                ? `calc(${width}% - 0px)`
                                : width === 100
                                ? `calc(${width}% - 16px)`
                                : `calc(${width}% - 8px)`,
                    }}
                />
            </div>
            <div className='h-10 -translate-y-2 border-l-[1px] border-gray-700'></div>
            <SweepInput
                currentValue={numberSweep}
                enabled={enabled}
                maxValue={maxProgress}
                onDecreaseNumber={onDecreaseNumber}
                onIncreaseNumber={onIncreaseNumber}
                onProgressChange={onProgressChange}
            />
        </div>
    )
}

export default SweepSlide

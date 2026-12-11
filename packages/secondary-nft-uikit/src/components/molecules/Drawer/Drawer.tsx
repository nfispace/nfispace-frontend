import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useEffect, useState } from 'react'

import useScreenSizeTailwind, { ScreenSize } from '@marketplace/secondary-nft/src/hooks/useScreenSizeTailwind'

import Button from '../../atoms/Button/Button'
export interface IDrawerProps {
    children: JSX.Element | JSX.Element[]
    visible?: boolean
    /** Note: show close button "X" */
    isShowCloseButton?: boolean
    isShowBorderTitle?: boolean
    containerClass?: string
    customHeight?: string
    radiusClass?: string
    paddingClass?: string
    fullPage?: boolean
    isScroll?: boolean
    /** Title CSS
     * Default : 'typo-body1-semi text-colors-text-primary desktop:typo-h3-semi'
     */
    isFullScreen?: boolean
    titleCss?: string
    title?: string
    wordings?: {
        clearAll: string
        apply: string
    }

    onClose?: () => void
    onClear?: () => void
    onApply?: () => void
}

const Drawer = (props: IDrawerProps) => {
    const {
        children,
        visible,
        title,
        containerClass,
        paddingClass,
        titleCss,
        onClose,
        onClear,
        onApply,
        radiusClass = 'rounded-t-radius-4xl',
        fullPage = false,
        isShowCloseButton = true,
        isShowBorderTitle = false,
        isFullScreen = false,
        isScroll = true,
        wordings,
    } = props
    const [transitionClass, setClass] = useState('')
    const [applyClass, setApplyClass] = useState('hidden')
    const [showContent, setContent] = useState(false)
    const screenSize = useScreenSizeTailwind()

    useEffect(() => {
        if (visible) {
            setTimeout(() => {
                setApplyClass('')
                setClass(
                    `animate-slideToRightModal ${
                        screenSize === ScreenSize.Mobile || screenSize === ScreenSize.Tablet ? 'modal-open' : ''
                    }`,
                )
                setContent(true)
            }, 0)
        } else {
            setTimeout(() => {
                setClass('animate-slideToLeftModal')
            }, 0)
            setTimeout(() => {
                setApplyClass('hidden')
                setContent(false)
            }, 200)
        }
    }, [visible])

    return (
        <div
            aria-hidden='false'
            className={`fixed bottom-0 left-0 right-0 z-[999] flex w-full flex-col items-end justify-end overflow-hidden bg-colors-background-primary desktop:hidden ${
                containerClass ? containerClass : ''
            } ${applyClass} ${transitionClass} `}
        >
            {showContent && (
                <div
                    className={`no-scrollbar flex h-full w-full flex-col items-start p-4 ${radiusClass} ${
                        isFullScreen ? 'max-h-[100dvh] min-h-[100dvh]' : 'max-h-[calc(100dvh-80px)] min-h-[calc(100dvh-80px)]'
                    }`}
                >
                    {(title || isShowCloseButton !== false) && (
                        <div
                            className={`flex h-[36px] w-full items-center ${
                                isShowCloseButton ? 'justify-between' : 'justify-center'
                            } ${isShowBorderTitle ? 'border-b border-colors-border-primary pb-2 mobile:pb-spacing-xl' : ''}`}
                        >
                            <p className={titleCss || 'typo-h4-semi text-colors-text-primary mobile:typo-body1-semi'}>
                                {title}
                            </p>
                            {isShowCloseButton && (
                                <button
                                    aria-label='button x mark'
                                    className={`ms-auto inline-flex ${
                                        fullPage ? 'h-8' : 'h-8 w-8'
                                    } items-center justify-center rounded-lg bg-transparent`}
                                    data-modal-hide='default-modal'
                                    onClick={onClose}
                                    type='button'
                                >
                                    <FontAwesomeIcon
                                        className={` ${
                                            fullPage ? 'h-[18px] w-[18px]' : 'h-[15px] w-[15px]'
                                        } text-colors-text-tertiary`}
                                        icon={faXmark}
                                    />
                                </button>
                            )}
                        </div>
                    )}
                    <div
                        className={`w-full ${isScroll ? `overflow-y-scroll` : ``}  ${paddingClass ? paddingClass : `pt-4`} ${
                            isFullScreen
                                ? 'max-h-[calc(100dvh-132px)] min-h-[calc(100dvh-132px)]'
                                : 'max-h-[calc(100dvh-212px)] min-h-[calc(100dvh-212px)]'
                        } pr-2`}
                    >
                        {children}
                    </div>
                    {typeof onApply === 'function' && (
                        <div className={`grid min-h-[80px] w-full grid-cols-2 items-center justify-center gap-2 pt-4 shadow-lg`}>
                            <Button customWidth={'w-full'} onClick={onClear} type='secondary'>
                                {wordings?.clearAll}
                            </Button>
                            <Button customWidth={'w-full'} onClick={onApply} type='primary'>
                                {wordings?.apply}
                            </Button>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default Drawer

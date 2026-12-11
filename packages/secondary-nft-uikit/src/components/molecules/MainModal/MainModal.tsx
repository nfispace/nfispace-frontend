import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
export interface IMainModalProps {
    children?: JSX.Element | JSX.Element[]
    visible?: boolean
    /** Note: show close button "X" */
    isShowCloseButton?: boolean
    isShowBorderTitle?: boolean
    width?: number
    widthCss?: string
    /** Title CSS
     * Default : 'typo-body1-semi text-colors-text-primary desktop:typo-h3-semi'
     */
    titleCss?: string
    title?: string | JSX.Element
    wrapperClassName?: string
    containerClassName?: string
    onClose?: () => void
    isTransform?: boolean
    isChildrenOverflow?: boolean
    canCloseFromOutside?: boolean
    outerClass?: string
    closeIconClassName?: string
    titleContainerClassName?: string
    outerWrapperClassName?: string
    dataTestID?: {
        container?: string
    }
}

const MainModal = (props: IMainModalProps) => {
    const {
        children,
        visible,
        title,
        widthCss,
        titleCss,
        onClose,
        isShowCloseButton = true,
        isShowBorderTitle = false,
        wrapperClassName = '',
        containerClassName = 'p-spacing-4xl',
        width,
        isTransform = true,
        isChildrenOverflow = false,
        canCloseFromOutside = true,
        outerClass = '',
        closeIconClassName,
        outerWrapperClassName,
        titleContainerClassName,
        dataTestID,
    } = props

    return (
        <div className={`fixed left-0 right-0 top-0 z-[999] h-full w-full ${outerClass} ${visible ? `modal-open` : 'invisible'}`}>
            <div
                className='absolute z-0 min-h-full w-full cursor-pointer bg-black bg-opacity-25'
                onClick={canCloseFromOutside ? onClose : () => {}}
            />
            <div
                className={`absolute z-10 flex h-full w-full items-center justify-center overflow-x-hidden overflow-y-scroll mobile:overflow-y-hidden ${outerWrapperClassName}`}
            >
                <div
                    className={`no-scrollbar relative max-h-full ${wrapperClassName} ${
                        isTransform
                            ? `transform transition-[transform,opacity] ease-out ${
                                  visible ? 'translate-y-0 opacity-100 duration-300' : 'translate-y-[20vh] opacity-0 duration-150'
                              }`
                            : ``
                    }`}
                >
                    <div
                        className={`grid ${
                            isChildrenOverflow ? `max-h-[100dvh]` : ``
                        } min-w-[300px] grid-rows-[max-content_1fr] rounded-b-radius-2xl rounded-t-radius-2xl bg-colors-component-buttons-secondary-foreground-hover transition-all ease-in-out mobile:h-fit mobile:max-h-screen  ${
                            widthCss || 'w-full'
                        } ${containerClassName}`}
                        data-testid={dataTestID?.container}
                        style={isTransform ? {} : { width: width }}
                    >
                        {(title || isShowCloseButton !== false) && (
                            <div
                                className={`flex ${typeof title === 'string' ? 'items-center ' : 'items-start'} ${
                                    !isShowCloseButton ? 'justify-center' : 'justify-between'
                                } ${
                                    isShowBorderTitle ? 'border-b border-colors-border-primary pb-spacing-xl' : ''
                                } ${titleContainerClassName}`}
                            >
                                {typeof title === 'string' ? (
                                    <span className={titleCss || 'typo-body1-semi text-colors-text-primary'}>{title}</span>
                                ) : (
                                    title
                                )}
                                {isShowCloseButton && (
                                    <button
                                        aria-label='button x mark'
                                        className='ms-auto inline-flex h-8 w-8 items-center justify-center rounded-lg bg-transparent'
                                        data-modal-hide='default-modal'
                                        onClick={onClose}
                                        type='button'
                                    >
                                        <FontAwesomeIcon
                                            className={`h-[36px] w-[15px] text-colors-text-tertiary ${closeIconClassName}`}
                                            icon={faXmark}
                                        />
                                    </button>
                                )}
                            </div>
                        )}
                        {children}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MainModal

import parse from 'html-react-parser'
import useTranslation from 'next-translate/useTranslation'
import { useRef, useState } from 'react'

import Button from '../../../atoms/Button/Button'
import { Checkbox } from '../../../atoms/Checkbox'
import { ArrowDownIcon } from '../../../atoms/Icons/ArrowDownIcon'
import MainModal, { IMainModalProps } from '../../../molecules/MainModal/MainModal'

export interface ITosAndPrivacyNoticeModalProps extends IMainModalProps {
    wordings: {
        title: string
        latestDateEdit: string
        checkboxText: string
        submitButton: string
    }
    latestDateEdit: string
    detail: string
    onClickSubmit: () => void
}

const TosAndPrivacyNoticeModal = (props: ITosAndPrivacyNoticeModalProps) => {
    const { wordings, latestDateEdit = '', detail = '', onClickSubmit, onClose, ...rest } = props
    const [readAllContent, setReadAllContent] = useState(false)
    const [isChecked, setIsChecked] = useState(false)
    const [visible, setVisible] = useState(rest?.visible)
    const wrapperRef = useRef<HTMLDivElement | null>(null)

    const { t } = useTranslation()

    const onScrollContent = (e: React.FormEvent<EventTarget>) => {
        if (readAllContent) return
        const { scrollHeight, scrollTop, clientHeight } = e.target as HTMLInputElement
        const offset = 100
        const isScrollToBottom = scrollHeight - scrollTop <= clientHeight + offset
        if (readAllContent !== isScrollToBottom) {
            setReadAllContent(isScrollToBottom)
        }
    }

    const handleScrollDownToBottom = () => {
        if (wrapperRef?.current) {
            wrapperRef?.current?.scrollTo({ top: wrapperRef?.current?.scrollHeight, behavior: 'smooth' })
        }
    }

    const onClick = () => {
        onClickSubmit()
        setVisible(false)
    }

    return (
        <MainModal
            containerClassName='p-spacing-4xl mobile:p-spacing-3xl mobile:!max-h-fit'
            isShowCloseButton={false}
            isTransform={false}
            onClose={onClose}
            outerWrapperClassName={'mobile:!overflow-y-scroll'}
            titleCss='typo-h3-semi text-colors-text-primary'
            visible={visible}
            widthCss='w-full desktop:max-w-[650px]'
            {...rest}
        >
            <div className='relative flex w-full flex-col items-center justify-start p-spacing-none'>
                <div className='flex w-full flex-col items-start justify-start'>
                    <div className='flex w-full flex-col  border-b border-colors-border-primary pb-spacing-xl'>
                        <p className='typo-h3-semi text-colors-text-primary mobile:typo-h4-semi'>{wordings?.title}</p>
                        <p className='typo-small-reg text-colors-text-secondary'>
                            {wordings?.latestDateEdit} {latestDateEdit}
                        </p>
                    </div>

                    <div
                        className='consent-proposal-modal mobile-w-[100%] mt-spacing-lg h-[572px] max-h-[50vh] max-w-[100%] overflow-y-scroll  break-words text-colors-text-primary dark:typo-body3-reg'
                        onScroll={onScrollContent}
                        ref={wrapperRef}
                    >
                        {parse(detail?.replace(/<style>[\s\S]*?<\/style>/, ``))}
                    </div>
                </div>

                <button
                    className='my-6 flex cursor-pointer flex-row items-center gap-[7px] rounded-[816px] bg-colors-foreground-primary px-4 py-2'
                    onClick={handleScrollDownToBottom}
                >
                    <ArrowDownIcon color={'var(--colors-text-primary)'} size={10} />
                    <p className='typo-small-reg  text-colors-text-primary'>{t('secondary:COMMON_SCROLL_DOWN_TO_BOTTOM')}</p>
                </button>

                <div className='mb-spacing-3xl flex w-full gap-spacing-md'>
                    <Checkbox
                        checked={isChecked}
                        onChange={() => {
                            setIsChecked((isChecked) => !isChecked)
                        }}
                        type={'checkbox'}
                    />
                    <span
                        className='typo-body3-reg cursor-pointer text-colors-text-primary'
                        onClick={() => setIsChecked((isChecked) => !isChecked)}
                    >
                        {wordings?.checkboxText}
                    </span>
                </div>

                <Button disabled={!readAllContent || !isChecked} onClick={onClick} rounded='rounded-radius-4xl' type='primary'>
                    <span className='typo-body2-semi'>{wordings?.submitButton}</span>
                </Button>
            </div>
        </MainModal>
    )
}

export default TosAndPrivacyNoticeModal

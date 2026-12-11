import Button from '../../atoms/Button/Button'
import MainModal, { IMainModalProps } from '../../molecules/MainModal/MainModal'

export interface IShareModal extends IMainModalProps {
    text: string
    wordings: {
        buttonText: string
    }
    onCopy: () => void
}

export const ShareModal = (props: IShareModal) => {
    const { text, title, visible, wordings, onClose, onCopy } = props

    const copyContent = async (text: string) => {
        await navigator.clipboard.writeText(text)
        onCopy()
    }

    return (
        <MainModal
            onClose={onClose}
            title={title}
            titleCss='typo-body1-semi text-colors-text-primary'
            visible={visible}
            widthCss={'mobile:p-6 mobile:mx-4'}
        >
            <div className='mt-8 flex min-w-[120px] items-center gap-[8px] rounded-[48px] bg-colors-background-disable py-2 pl-6 pr-2 tablet:max-w-[416px] desktop:max-w-[416px]'>
                <div className='typo-body2-reg max-w-full truncate text-colors-text-primary'>{text}</div>
                <Button
                    className='!rounded-radius-3xl !border-colors-border-primary bg-colors-background-tertiary !px-spacing-3xl !py-spacing-md'
                    customHeight='h-[36px]'
                    customWidth='w-[83px]'
                    onClick={() => {
                        copyContent(text)
                    }}
                    type='secondary'
                >
                    <span className='typo-body3-med text-colors-text-primary'>{wordings?.buttonText}</span>
                </Button>
            </div>
        </MainModal>
    )
}

export default ShareModal

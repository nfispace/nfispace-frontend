import Button from '../../atoms/Button/Button'
import { CloseXMarkIcon } from '../../atoms/Icons/CloseXMarkIcon'
import MainModal, { IMainModalProps } from '../../molecules/MainModal/MainModal'

export interface IErrorModal extends IMainModalProps {
    wordings: {
        title: string
        description: string
        buttonLabel: string
    }
}

const ErrorModal = (props: IErrorModal) => {
    const { wordings, dataTestID, ...rest } = props

    return (
        <MainModal dataTestID={dataTestID} isShowCloseButton={false} onClose={rest?.onClose} visible={rest?.visible} {...rest}>
            <div className='flex w-full flex-col gap-spacing-3xl tablet:w-[300px] desktop:w-[300px]'>
                <div className='flex flex-col items-center gap-spacing-xl'>
                    <CloseXMarkIcon size={60} />
                    <div className='flex flex-col items-center gap-spacing-md'>
                        <p className='typo-h4-semi text-center text-colors-text-primary'>{wordings?.title}</p>
                        <p className='typo-body2-reg text-center tracking-[-0.02em] text-colors-text-secondary'>
                            {wordings?.description}
                        </p>
                    </div>
                </div>
                <Button
                    buttonId='received-modal-received-btn-close'
                    className='h-[48px] w-full rounded-radius-4xl bg-colors-component-buttons-primary-background shadow-shadow-xs hover:bg-colors-component-buttons-primary-background'
                    customHeight='h-[48px]'
                    onClick={rest.onClose}
                    type='secondary'
                >
                    <p className='typo-body2-semi text-colors-text-on-brand'>{wordings?.buttonLabel}</p>
                </Button>
            </div>
        </MainModal>
    )
}

export default ErrorModal

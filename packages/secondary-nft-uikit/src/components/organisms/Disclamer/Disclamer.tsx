import dynamic from 'next/dynamic'

import { IMainModalProps } from '../../molecules/MainModal/MainModal'
const Button = dynamic(() => import('../../atoms/Button/Button'))
const MainModal = dynamic(() => import('../../molecules/MainModal/MainModal'))
const ExclamationIcon = dynamic(() => import('../../atoms/Icons/ExclamationIcon/ExclamationIcon'))

export interface IDisclamerProps extends IMainModalProps {
    wordings: {
        close: string
        disclamer: string
        detail: string
    }
}

export const Disclamer = (props: IDisclamerProps) => {
    const { visible, onClose, wordings } = props

    return (
        <MainModal
            isShowBorderTitle={false}
            isShowCloseButton={false}
            onClose={onClose}
            visible={visible}
            widthCss='min-w-[364px] w-[364px]'
        >
            <div className='flex h-full w-full flex-col items-center justify-center gap-spacing-3xl'>
                <div className='flex h-max w-full flex-col items-center justify-center gap-4 text-center'>
                    <ExclamationIcon color='var(--colors-foreground-warning-secondary)' size={60} />
                    <div className='flex flex-col items-center justify-center gap-2'>
                        <p className='typo-h4-semi text-wrap text-colors-text-primary'>{wordings.disclamer}</p>
                        <p className='typo-body2-reg text-colors-text-secondary'>{wordings.detail}</p>
                    </div>
                </div>
                <Button ariaLabel='Close Disclamer' customWidth='w-full' onClick={onClose} type='primary'>
                    {wordings.close}
                </Button>
            </div>
        </MainModal>
    )
}

export default Disclamer

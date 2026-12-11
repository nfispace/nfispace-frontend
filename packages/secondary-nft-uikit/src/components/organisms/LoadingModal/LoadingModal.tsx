import dynamic from 'next/dynamic'

import { IMainModalProps } from '../../molecules/MainModal/MainModal'
const CircleLoadingIcon = dynamic(() => import('../../atoms/Icons/CircleLoadingIcon/CircleLoadingIcon'))
const MainModal = dynamic(() => import('../../molecules/MainModal/MainModal'))

export interface ILoadingModalProps extends IMainModalProps {
    wordings: {
        title: string
        description: string
    }
}

export const LoadingModal = (props: ILoadingModalProps) => {
    const { wordings, ...rest } = props

    return (
        <MainModal onClose={rest?.onClose} visible={rest?.visible} {...rest}>
            <div className='flex flex-col items-center gap-spacing-3xl px-[24px] py-[22px] desktop:px-[24px] desktop:py-[6px]'>
                <CircleLoadingIcon />
                <div className='flex flex-col items-center gap-spacing-xs'>
                    <div className='typo-body3-semi text-colors-text-primary'>{wordings?.title}</div>
                    <div className='typo-body3-reg text-colors-text-primary text-opacity-50'>{wordings?.description}</div>
                </div>
            </div>
        </MainModal>
    )
}

export default LoadingModal

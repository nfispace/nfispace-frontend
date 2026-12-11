import dynamic from 'next/dynamic'

import { IMainModalProps } from '../../molecules/MainModal/MainModal'

const CircleLoadingIcon = dynamic(() => import('../../atoms/Icons/CircleLoadingIcon/CircleLoadingIcon'))
const MainModal = dynamic(() => import('../../molecules/MainModal/MainModal'))

export interface IBlockConfirmationModalProps extends IMainModalProps {
    currentBlock: number
    totalBlock: number
    wordings: {
        title: string
        description: string
    }
}

export const BlockConfirmationModal = (props: IBlockConfirmationModalProps) => {
    const { currentBlock = 0, totalBlock = 6, wordings, ...rest } = props

    return (
        <MainModal
            isShowCloseButton={false}
            onClose={rest?.onClose}
            visible={rest?.visible}
            widthCss='min-w-[276px] w-[276px]'
            {...rest}
        >
            <div className='flex flex-col items-center gap-spacing-3xl py-[6px] desktop:py-[10px]'>
                <CircleLoadingIcon />
                <div className='flex flex-col items-center gap-spacing-xs'>
                    <div className='typo-body3-med leading-6 text-colors-text-primary desktop:typo-body3-semi'>
                        {wordings?.title}
                        {` (${currentBlock}/${totalBlock})`}
                    </div>
                    <div className='typo-body3-reg leading-6 text-colors-text-primary'>{wordings?.description}</div>
                </div>
            </div>
        </MainModal>
    )
}

export default BlockConfirmationModal

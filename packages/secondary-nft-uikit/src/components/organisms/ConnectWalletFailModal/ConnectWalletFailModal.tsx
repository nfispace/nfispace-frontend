import dynamic from 'next/dynamic'

import Button from '../../atoms/Button/Button'
import { ArrowLeftIcon } from '../../atoms/Icons/ArrowLeftIcon'
import { MetamaskIcon } from '../../atoms/Icons/MetamaskIcon'
import { OKXIcon } from '../../atoms/Icons/OKXIcon'
import { RabbyIcon } from '../../atoms/Icons/RabbyIcon'
import { WalletConnectIcon } from '../../atoms/Icons/WalletConnectIcon/WalletConnectIcon'
import { IMainModalProps } from '../../molecules/MainModal/MainModal'
const MainModal = dynamic(() => import('../../molecules/MainModal/MainModal'))

export interface ILoadingModalProps extends IMainModalProps {
    wordings: {
        header: string
        description: string
        button: string
    }
    type: 'okx' | 'metamask' | 'rabby' | 'walletconnect'
    onClickBack: () => void
    onClickRetry: () => void
}

export const ConnectWalletFailModal = (props: ILoadingModalProps) => {
    const { wordings, type, onClickBack, onClickRetry, ...rest } = props

    const renderLogo = (type: 'okx' | 'metamask' | 'rabby' | 'walletconnect') => {
        switch (type) {
            case 'okx':
                return <OKXIcon size={48} />
            case 'rabby':
                return <RabbyIcon size={48} />
            case 'metamask':
                return <MetamaskIcon size={48} />
            case 'walletconnect':
                return <WalletConnectIcon size={48} />
        }
    }
    return (
        <MainModal
            closeIconClassName='!text-colors-text-primary !w-[13px]'
            containerClassName='pt-2 px-4 pb-5 !rounded-lg'
            isShowCloseButton={true}
            onClose={rest?.onClose}
            visible={rest?.visible}
            widthCss='mobile:w-[340px] w-[430px]'
            {...rest}
        >
            <div className='absolute left-4 top-[15px] cursor-pointer' onClick={onClickBack}>
                <ArrowLeftIcon color='var(--colors-text-primary)' size={22} />
            </div>
            <div className='flex flex-col items-center gap-5'>
                <div className='relative h-[90px] w-[90px]'>
                    <div
                        className='relative flex h-[90px] w-[90px] items-center justify-center rounded-full bg-colors-text-error shadow-[0_2px_6px_0_#24C4A133]'
                        data-testid='circle-loading-icon'
                    >
                        <div className='rounded-ful h-[84px] w-[84px] rounded-full bg-colors-component-buttons-secondary-foreground-hover'></div>
                    </div>
                    <div className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform'>
                        {renderLogo(type)}
                    </div>
                </div>
                <div className='flex h-12 flex-col gap-1'>
                    <p className='typo-body2-med text-colors-text-primary'>{wordings?.header}</p>
                    <p className='typo-body3-reg text-colors-text-secondary'>{wordings?.description}</p>
                </div>
                <Button customHeight='h-10' onClick={onClickRetry} type='primary'>
                    <p className='typo-body3-med text-colors-text-on-brand'>{wordings?.button}</p>
                </Button>
            </div>
        </MainModal>
    )
}

export default ConnectWalletFailModal

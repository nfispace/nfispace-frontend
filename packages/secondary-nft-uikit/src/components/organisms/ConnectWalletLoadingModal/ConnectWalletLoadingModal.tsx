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
        description: string
        button: string
    }
    type: 'okx' | 'metamask' | 'rabby' | 'walletconnect'
    /**
     * Art for the wallet actually being connected, drawn in place of the one `type` implies.
     * A wallet this app has no `type` for is reported as `metamask`, so without this the
     * reader would be told to check MetaMask while a different wallet holds the prompt.
     */
    logo?: JSX.Element
    onClickBack: () => void
}

export const ConnectWalletLoadingModal = (props: ILoadingModalProps) => {
    const { wordings, type, logo, onClickBack, ...rest } = props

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
                        className='relative flex h-[90px] w-[90px] animate-spin items-center justify-center rounded-full bg-colors-foreground-brand-primary shadow-[0_2px_6px_0_#24C4A133]'
                        data-testid='circle-loading-icon'
                    >
                        <div className='absolute -left-1 -top-1 h-[49px] w-[49px] bg-colors-component-buttons-secondary-foreground-hover'></div>
                        <div className='h-[84px] w-[84px] rounded-full bg-colors-component-buttons-secondary-foreground-hover'></div>
                    </div>
                    <div className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transform'>
                        {logo ?? renderLogo(type)}
                    </div>
                </div>
                <p className='typo-body3-reg text-colors-text-primary'>{wordings?.description}</p>
                <Button
                    childrenClassName='typo-body3-med'
                    className='!rounded-full !bg-colors-background-secondary'
                    customHeight='h-10'
                    disabled={true}
                    type='primary'
                >
                    <p className='typo-body3-med text-colors-text-disable'>{wordings?.button}</p>
                </Button>
            </div>
        </MainModal>
    )
}

export default ConnectWalletLoadingModal

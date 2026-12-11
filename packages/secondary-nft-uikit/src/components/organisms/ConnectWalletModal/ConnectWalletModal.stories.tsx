import type { Meta, StoryFn } from '@storybook/react'

import type { IConnectWalletModalProps } from './ConnectWalletModal'
import { MetamaskIcon } from '../../atoms/Icons/MetamaskIcon/MetamaskIcon'
import { OKXIcon } from '../../atoms/Icons/OKXIcon/OKXIcon'
import { WalletConnectIcon } from '../../atoms/Icons/WalletConnectIcon/WalletConnectIcon'
import { ConnectWalletModal } from './ConnectWalletModal'

export default {
    title: 'organisms/ConnectWalletModal',
    component: ConnectWalletModal,
    argTypes: {},
} as Meta

const Template: StoryFn<IConnectWalletModalProps> = (args) => <ConnectWalletModal {...args} />

export const DefaultConnectWalletModal = Template.bind({})
DefaultConnectWalletModal.storyName = 'Connect wallet modal'
DefaultConnectWalletModal.args = {
    isOpen: true,
    wallets: [
        { name: 'MetaMask', isInstalled: true, onClick: () => {}, icon: <MetamaskIcon size={32} />, wording: 'MetaMask' },
        { name: 'OKX', isInstalled: false, onClick: () => {}, icon: <OKXIcon size={32} />, wording: 'OKX Wallet' },
        { name: 'WalletConnect', isInstalled: true, onClick: () => {}, icon: <WalletConnectIcon size={32} />, wording: 'WalletConnect' },
    ],
    wordings: {
        title: 'Connect Wallet',
        conditionLogin: 'By logging in, you agree to our Terms of Service and our Privacy Policy',
        install: 'Installed',
    },
    onClose: () => {},
}

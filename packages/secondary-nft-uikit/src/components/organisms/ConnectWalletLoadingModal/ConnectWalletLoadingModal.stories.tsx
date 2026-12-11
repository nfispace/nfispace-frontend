import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import { ConnectWalletLoadingModal, ILoadingModalProps } from './ConnectWalletLoadingModal'

export default {
    title: 'organisms/ConnectWalletLoadingModal',
    component: ConnectWalletLoadingModal,
    argTypes: {},
} as Meta

const Template: StoryFn<ILoadingModalProps> = (args) => {
    const [visible, setVisible] = useState(false)

    return (
        <>
            <Button onClick={() => setVisible(true)} type='secondary'>
                Click to open Loading Modal
            </Button>
            <ConnectWalletLoadingModal {...args} onClose={() => setVisible(false)} visible={visible} />
        </>
    )
}

export const DefaultLoadingModal = Template.bind({})
DefaultLoadingModal.storyName = 'Loading Modal'
DefaultLoadingModal.args = {
    isShowCloseButton: true,
    wordings: {
        description: 'Waiting for OKX',
        button: 'Connecting',
    },
}

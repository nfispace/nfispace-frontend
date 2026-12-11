import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import { ConnectWalletFailModal, ILoadingModalProps } from './ConnectWalletFailModal'

export default {
    title: 'organisms/ConnectWalletFailModal',
    component: ConnectWalletFailModal,
    argTypes: {},
} as Meta

const Template: StoryFn<ILoadingModalProps> = (args) => {
    const [visible, setVisible] = useState(false)

    return (
        <>
            <Button onClick={() => setVisible(true)} type='secondary'>
                Click to open Loading Modal
            </Button>
            <ConnectWalletFailModal {...args} onClose={() => setVisible(false)} visible={visible} />
        </>
    )
}

export const DefaultLoadingModal = Template.bind({})
DefaultLoadingModal.storyName = 'Loading Modal'
DefaultLoadingModal.args = {
    isShowCloseButton: true,
    wordings: {
        header: "Couldn't connect wallet",
        description: 'Please try connecting again',
        button: 'Retry',
    },
}

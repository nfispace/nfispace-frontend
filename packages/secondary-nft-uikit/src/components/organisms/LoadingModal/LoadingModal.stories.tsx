import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import { LoadingModal, ILoadingModalProps } from './LoadingModal'

export default {
    title: 'organisms/LoadingModal',
    component: LoadingModal,
    argTypes: {},
} as Meta

const Template: StoryFn<ILoadingModalProps> = (args) => {
    const [visible, setVisible] = useState(false)

    return (
        <>
            <Button onClick={() => setVisible(true)} type='secondary'>
                Click to open Loading Modal
            </Button>
            <LoadingModal {...args} onClose={() => setVisible(false)} visible={visible} />
        </>
    )
}

export const DefaultLoadingModal = Template.bind({})
DefaultLoadingModal.storyName = 'Loading Modal'
DefaultLoadingModal.args = {
    isShowCloseButton: false,
    wordings: {
        title: 'Loading',
        description: 'Please wait ...',
    },
}

import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import ErrorModal, { IErrorModal } from './ErrorModal'

export default {
    title: 'organisms/ErrorModal',
    component: ErrorModal,
    argTypes: {},
} as Meta

const Template: StoryFn<IErrorModal> = (args) => {
    const [visible, setVisible] = useState(false)

    return (
        <>
            <Button onClick={() => setVisible(true)} type='secondary'>
                Click to open Some thing went wrong modal
            </Button>
            <ErrorModal {...args} onClose={() => setVisible(false)} visible={visible} />
        </>
    )
}

export const DefaultErrorModal = Template.bind({})
DefaultErrorModal.storyName = 'ErrorModal'
DefaultErrorModal.args = {
    isShowCloseButton: false,
    wordings: {
        title: 'Something went wrong',
        description: 'Sorry, An error occurred. Please try again',
        buttonLabel: 'Close',
    },
}

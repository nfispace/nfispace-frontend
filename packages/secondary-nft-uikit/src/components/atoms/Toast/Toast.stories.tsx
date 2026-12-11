import type { Meta, StoryFn } from '@storybook/react'

import type { IToastProps } from './Toast'
import Toast from './Toast'

export default {
    title: 'atoms/Toast',
    component: Toast,
    argTypes: {
        type: {
            options: ['success', 'warning', 'delete'],
            control: { type: 'select' },
        },
    },
} as Meta

const Template: StoryFn<IToastProps> = (args) => <Toast {...args} />

export const SuccessToast = Template.bind({})
SuccessToast.storyName = 'Default'
SuccessToast.args = {
    type: 'success',
    context: 'success toast',
    onClose: () => {},
}

export const WarningToast = Template.bind({})
WarningToast.storyName = 'Default'
WarningToast.args = {
    type: 'warning',
    context: 'warning toast',
    onClose: () => {},
}

export const DeleteToast = Template.bind({})
DeleteToast.storyName = 'Default'
DeleteToast.args = {
    type: 'delete',
    context: 'delete toast',
    onClose: () => {},
}

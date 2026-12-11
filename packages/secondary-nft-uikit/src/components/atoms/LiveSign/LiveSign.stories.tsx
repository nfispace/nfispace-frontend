import type { Meta, StoryFn } from '@storybook/react'

import type { ILiveSign } from './LiveSign'
import { LiveSign } from './LiveSign'

export default {
    title: 'atoms/LiveSign',
    component: LiveSign,
    argTypes: {
        type: {
            options: ['default', 'live-now', 'live-end'],
            control: { type: 'radio' },
        },
    },
} as Meta

const Template: StoryFn<ILiveSign> = (args) => <LiveSign {...args} />

export const DefaultLiveSign = Template.bind({})
DefaultLiveSign.storyName = 'default'
DefaultLiveSign.args = {
    size: 12,
    type: 'default',
}

export const InputLiveSign = Template.bind({})
InputLiveSign.storyName = 'live-now'
InputLiveSign.args = {
    size: 12,
    type: 'live-now',
}

export const TextAreaLiveSign = Template.bind({})
TextAreaLiveSign.storyName = 'live-end'
TextAreaLiveSign.args = {
    size: 12,
    type: 'live-end',
}

import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { EventTransfer } from './EventTransfer'

export default {
    title: 'atoms/Icon/EventTransfer',
    component: EventTransfer,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <EventTransfer {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Enter Icon'
DefaultIcon.args = {
    color: '#1A1A1A',
    size: 24,
}

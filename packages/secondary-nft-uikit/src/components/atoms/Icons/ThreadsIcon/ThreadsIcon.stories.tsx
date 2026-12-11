import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { ThreadsIcon } from './ThreadsIcon'

export default {
    title: 'atoms/Icon/ThreadsIcon',
    component: ThreadsIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <ThreadsIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'ThreadsIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { XIcon } from './XIcon'

export default {
    title: 'atoms/Icon/XIcon',
    component: XIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <XIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'XIcon'
DefaultIcon.args = {
    color: '#161616',
    size: 24,
}

import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { InstagramIcon } from './InstagramIcon'

export default {
    title: 'atoms/Icon/InstagramIcon',
    component: InstagramIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <InstagramIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'InstagramIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

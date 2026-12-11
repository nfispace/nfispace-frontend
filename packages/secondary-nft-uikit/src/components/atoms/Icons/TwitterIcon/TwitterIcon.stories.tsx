import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { TwitterIcon } from './TwitterIcon'

export default {
    title: 'atoms/Icon/TwitterIcon',
    component: TwitterIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <TwitterIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'TwitterIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

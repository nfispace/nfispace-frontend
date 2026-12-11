import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { FacebookIcon } from './FacebookIcon'

export default {
    title: 'atoms/Icon/FacebookIcon',
    component: FacebookIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <FacebookIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'FacebookIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

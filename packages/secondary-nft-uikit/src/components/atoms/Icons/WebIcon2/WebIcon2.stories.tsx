import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { WebIcon2 } from './WebIcon2'

export default {
    title: 'atoms/Icon/WebIcon2',
    component: WebIcon2,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <WebIcon2 {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'WebIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

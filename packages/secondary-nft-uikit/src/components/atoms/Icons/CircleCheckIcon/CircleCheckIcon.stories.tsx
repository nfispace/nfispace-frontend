import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { CircleCheckIcon } from './CircleCheckIcon'

export default {
    title: 'atoms/Icon/CircleCheckIcon',
    component: CircleCheckIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <CircleCheckIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'CircleCheckIcon'
DefaultIcon.args = {
    color: '#000000',
    size: 24,
}

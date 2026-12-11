import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { Gift } from './Gift'

export default {
    title: 'atoms/Icon/Gift',
    component: Gift,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <Gift {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Gift Icon'

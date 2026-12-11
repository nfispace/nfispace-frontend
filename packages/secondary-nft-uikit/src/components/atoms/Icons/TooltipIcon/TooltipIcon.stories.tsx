import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { TooltipIcon } from './TooltipIcon'

export default {
    title: 'atoms/Icon/TooltipIcon',
    component: TooltipIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <TooltipIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'TooltipIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

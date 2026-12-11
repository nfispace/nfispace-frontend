import type { Meta, StoryFn } from '@storybook/react'

import { ChevronDownIcon } from './ChevronDownIcon'
import { IconProps } from '../types/Icon.interface'

export default {
    title: 'atoms/Icon/ChevronDownIcon',
    component: ChevronDownIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <ChevronDownIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'ChevronDownIcon'
DefaultIcon.args = {
    color: '#000000',
    size: 24,
}

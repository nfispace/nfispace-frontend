import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { ChevronBarLeftPagination } from './ChevronBarLeftPagination'

export default {
    title: 'atoms/Icon/ChevronBarLeftPagination',
    component: ChevronBarLeftPagination,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <ChevronBarLeftPagination {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'ChevronBarLeftPagination'
DefaultIcon.args = {
    color: '#000000',
    size: 24,
}

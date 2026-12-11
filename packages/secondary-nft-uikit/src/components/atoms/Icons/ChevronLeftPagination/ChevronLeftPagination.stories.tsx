import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { ChevronLeftPagination } from './ChevronLeftPagination'

export default {
    title: 'atoms/Icon/ChevronLeftPagination',
    component: ChevronLeftPagination,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <ChevronLeftPagination {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'ChevronLeftPagination'
DefaultIcon.args = {
    color: '#000000',
    size: 24,
}

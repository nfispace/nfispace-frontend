import type { Meta, StoryFn } from '@storybook/react'

import { ChevronLeftIcon } from './ChevronLeftIcon'
import { IconProps } from '../types/Icon.interface'

export default {
    title: 'atoms/Icon/ChevronLeftIcon',
    component: ChevronLeftIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <ChevronLeftIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'ChevronLeftIcon'
DefaultIcon.args = {
    color: '#000000',
    size: 24,
}

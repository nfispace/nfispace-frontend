import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { ArrowLeftIcon } from './ArrowLeftIcon'

export default {
    title: 'atoms/Icon/ArrowLeftIcon',
    component: ArrowLeftIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <ArrowLeftIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'ArrowLeftIcon'
DefaultIcon.args = {
    color: '#000000',
    size: 24,
}

import type { Meta, StoryFn } from '@storybook/react'

import { ChevronRightIcon } from './ChevronRightIcon'
import { IconProps } from '../types/Icon.interface'

export default {
    title: 'atoms/Icon/ChevronRightIcon',
    component: ChevronRightIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <ChevronRightIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'ChevronRightIcon'
DefaultIcon.args = {
    color: '#000000',
    size: 24,
}

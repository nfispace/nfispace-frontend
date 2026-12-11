import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { SoldIcon } from './SoldIcon'

export default {
    title: 'atoms/Icon/SoldIcon',
    component: SoldIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <SoldIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'SoldIcon'
DefaultIcon.args = {
    size: 24,
    color: '#1A1A1A',
}

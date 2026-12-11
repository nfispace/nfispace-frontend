import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { StoreIcon } from './StoreIcon'

export default {
    title: 'atoms/Icon/StoreIcon',
    component: StoreIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <StoreIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Store Icon'
DefaultIcon.args = {
    color: '#1A1A1A',
    size: 24,
}

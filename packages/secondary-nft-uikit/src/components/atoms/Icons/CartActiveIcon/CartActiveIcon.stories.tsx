import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { CartActiveIcon } from './CartActiveIcon'

export default {
    title: 'atoms/Icon/CartActiveIcon',
    component: CartActiveIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <CartActiveIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Cart Active Icon'
DefaultIcon.args = {
    color: '#00B359',
    size: 44,
}

import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { CartIcon } from './CartIcon'

export default {
    title: 'atoms/Icon/CartIcon',
    component: CartIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <CartIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Cart Icon'
DefaultIcon.args = {
    color: '#00B359',
    size: 44,
}

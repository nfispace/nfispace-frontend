import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { CartRemoveIcon } from './CartRemoveIcon'

export default {
    title: 'atoms/Icon/CartRemoveIcon',
    component: CartRemoveIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <CartRemoveIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Cart Icon'
DefaultIcon.args = {
    color: '#00B359',
    size: 44,
}

import type { Meta, StoryFn } from '@storybook/react'

import type { IButtonWithCartProps } from './ButtonWithCart'
import ButtonWithCart from './ButtonWithCart'

export default {
    title: 'molecules/ButtonWithCart',
    component: ButtonWithCart,
    argTypes: {},
} as Meta

const Template: StoryFn<IButtonWithCartProps> = (args) => <ButtonWithCart {...args} />

export const DefaultButtonWithCart = Template.bind({})
DefaultButtonWithCart.storyName = 'Default'
DefaultButtonWithCart.args = {
    wordings: { label: 'Buy now', cartDisabled: 'Added to cart', tooltip: 'This item is already in your cart' },
}

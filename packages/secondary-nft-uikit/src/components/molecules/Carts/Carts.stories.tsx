import type { Meta, StoryFn } from '@storybook/react'

import type { ICartsProps } from './Carts'
import Carts from './Carts'

export default {
    title: 'molecules/Carts',
    component: Carts,
    argTypes: {},
} as Meta

const Template: StoryFn<ICartsProps> = (args) => <Carts {...args} />

export const DefaultCarts = Template.bind({})
DefaultCarts.storyName = 'No item in cart'
DefaultCarts.args = {
    numberActive: 0,
}
export const ItemCarts = Template.bind({})
ItemCarts.storyName = 'Have item in cart'
ItemCarts.args = {
    numberActive: 9,
}

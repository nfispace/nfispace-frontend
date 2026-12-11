import type { Meta, StoryFn } from '@storybook/react'

import { CurrencyType } from '../../organisms/NFTCard'
import type { ICartsItemProps } from './CartItem'
import CartItem from './CartItem'

export default {
    title: 'molecules/CartItem',
    component: CartItem,
    argTypes: {},
} as Meta

const Template: StoryFn<ICartsItemProps> = (args) => <CartItem {...args} />

export const DefaultCarts = Template.bind({})
DefaultCarts.storyName = 'Item Cart'
DefaultCarts.args = {
    name: 'XRB SPIRITUAL',
    src: 'https://cdn.pixabay.com/photo/2024/05/01/00/37/tiger-8731137_1280.jpg',
    collectionName: 'XRB SPIRITUAL COLLECTION',
    nftPrice: {
        currency: CurrencyType.WETH,
        price: 2,
    },
}

export const DisableCarts = Template.bind({})
DisableCarts.storyName = 'Disable Item Cart'
DisableCarts.args = {
    listingId: '0x#GSDF',
    name: 'XRB SPIRITUAL',
    src: 'https://cdn.pixabay.com/photo/2024/05/01/00/37/tiger-8731137_1280.jpg',
    collectionName: 'XRB SPIRITUAL COLLECTION',
    nftPrice: {
        currency: CurrencyType.WETH,
        price: 2,
    },
}

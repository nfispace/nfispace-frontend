import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import type { ICartsItemProps } from '../../molecules/CartItem'
import { CurrencyType } from '../NFTCard'
import type { ICartProps } from './CartModal'
import { CartModal } from './CartModal'

export default {
    title: 'organisms/CartModal',
    component: CartModal,
    argTypes: {},
} as Meta

const createItem = (index: number): ICartsItemProps => ({
    listingId: `listing-${index}`,
    nftId: `nft-${index}`,
    name: `Sample item #${index}`,
    collectionName: 'Sample collection',
    collectionAddress: '0x0000000000000000000000000000000000000000',
    tokenId: `${index}`,
    src: 'https://placehold.co/100x100.png',
    nftPrice: {
        currency: CurrencyType.WETH,
        price: 0.25,
    },
})

const wordings: ICartProps['wordings'] = {
    clearAll: 'Clear all',
    insufficient: 'Insufficient balance',
    myCart: 'My cart',
    items: 'items',
    totalPrice: 'Total price',
    learnMore: 'Learn more',
    checkout: 'Checkout',
    noItemAddToCart: 'No items added to cart',
}

const dataTestID: ICartProps['dataTestID'] = {
    checkout: 'button-cart-checkout',
    clearAll: 'button-cart-clear-all',
    closeCart: 'button-cart-close',
    cartNavbar: 'button-cart-navbar',
    itemContainer: 'div-cart-item',
    itemImage: 'img-cart-item',
    totalItem: 'p-cart-total-item',
    noItemAddToCart: 'p-cart-no-item',
}

const Template: StoryFn<ICartProps> = (args) => {
    const [items, setItems] = useState<Array<ICartsItemProps>>(args?.items ?? [])
    const [visible, setVisible] = useState(args?.visible ?? false)

    const addItem = () => {
        if (items?.length < 10) {
            setItems([...items, createItem(items.length + 1)])
        }
    }

    const removeItem = (listingId: string) => {
        setItems(items.filter((item) => item.listingId !== listingId))
    }

    const clearAllItems = () => {
        setItems([])
    }

    const total = items.reduce((sum, item) => sum + item.nftPrice.price, 0)

    return (
        <div className='flex h-screen w-full items-start justify-end gap-2'>
            <button className='rounded-md border px-2 py-1' onClick={addItem}>
                Add Item
            </button>
            <CartModal
                {...args}
                handleClickOutside={() => setVisible(false)}
                items={items}
                onClearAllItems={clearAllItems}
                onOpenCartModal={() => setVisible(true)}
                onRemoveItem={(item) => {
                    args.onRemoveItem?.(item)
                    removeItem(item.listingId)
                }}
                totalPrice={{ ...args.totalPrice, total }}
                visible={visible}
            />
        </div>
    )
}

export const DefaultCart = Template.bind({})
DefaultCart.storyName = 'Default'
DefaultCart.args = {
    items: [createItem(1)],
    isInSufficient: false,
    visible: true,
    wordings,
    dataTestID,
    totalPrice: {
        total: 0.25,
        currency: CurrencyType.WETH,
        usd: '750.00',
    },
    onCheckout: () => {
        console.log('checkout')
    },
    onRemoveItem: (item) => {
        console.log('remove item', item)
    },
}

export const EmptyCart = Template.bind({})
EmptyCart.storyName = 'Empty'
EmptyCart.args = {
    items: [],
    isInSufficient: false,
    visible: true,
    wordings,
    dataTestID,
    totalPrice: {
        total: 0,
        currency: CurrencyType.WETH,
        usd: '0',
    },
    onCheckout: () => {
        console.log('checkout')
    },
    onRemoveItem: (item) => {
        console.log('remove item', item)
    },
}

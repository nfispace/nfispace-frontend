import type { Meta, StoryFn } from '@storybook/react'

import { CartIcon } from '../../atoms/Icons/CartIcon'
import { EllipsisIcon } from '../../atoms/Icons/EllipsisIcon'
import DropdownListItem from '../../molecules/DropdownListItem/DropdownListItem'
import type { INFTCardProps } from './NFTCard'
import { NFTCard, CurrencyType } from './NFTCard'

export default {
    title: 'organisms/NFTCard',
    component: NFTCard,
    argTypes: {},
} as Meta

const Template: StoryFn<INFTCardProps> = (args) => {
    return (
        <div className='relative h-[10vh] w-[30vw]'>
            <div className='aspect-[256/300] h-full w-full'>
                <NFTCard {...args} />
            </div>
        </div>
    )
}

const menuOptions = ['Transfer', 'List for sale', 'Cancel listing'].map((label) => (
    <DropdownListItem key={label} onClick={() => console.log(label)} wordings={{ label }} />
))

const baseDetail: INFTCardProps['detail'] = {
    nftId: 'nft-1234',
    listId: 'listing-1234',
    nftType: '721',
    listRemain: 1,
    listing: true,
    tokenNo: '1234',
    totalSupply: 10,
    image: 'https://placehold.co/640x640.png',
    name: 'Sample item #1234',
    isVerify: true,
    rarity: 'RARE',
    price: {
        price: 1.0,
        currency: CurrencyType.WETH,
        total: 1.0,
        lastSale: 0.8,
        lastSaleCurrency: CurrencyType.WETH,
    },
}

export const DefaultNFTCard = Template.bind({})
DefaultNFTCard.storyName = 'Default'
DefaultNFTCard.args = {
    options: menuOptions,
    detail: baseDetail,
    wordings: {
        label: 'Listing',
        lastSales: 'Last sales',
        price: 'Price',
    },
    menuButtonIcon: <EllipsisIcon color='white' size={24} />,
    onClickMenu: () => {},
}

export const NotListedNFTCard = Template.bind({})
NotListedNFTCard.storyName = 'Not Listed'
NotListedNFTCard.args = {
    options: menuOptions,
    detail: {
        ...baseDetail,
        tokenNo: '45',
        listing: false,
        listId: '',
        listRemain: 0,
    },
    wordings: {
        label: 'Listing',
        lastSales: 'Last sales',
        price: 'Price',
    },
    menuButtonIcon: <EllipsisIcon color='white' size={24} />,
    onClickMenu: () => {},
}

export const ClickCartNFTCard = Template.bind({})
ClickCartNFTCard.storyName = 'Cart List'
ClickCartNFTCard.args = {
    detail: {
        ...baseDetail,
        isVerify: false,
    },
    wordings: {
        label: 'Buy Now',
        lastSales: 'Last sales',
        price: 'Price',
    },
    menuButtonIcon: <CartIcon color='white' size={32} />,
    onClickMenu: () => {},
}

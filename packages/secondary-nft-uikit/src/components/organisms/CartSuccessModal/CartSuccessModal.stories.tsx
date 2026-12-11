import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import { CurrencyType } from '../NFTCard'
import { CartSuccessModal, ICartSuccessModalProps } from './CartSuccessModal'

export default {
    title: 'organisms/CartSuccessModal',
    component: CartSuccessModal,
} as Meta

const Template: StoryFn<ICartSuccessModalProps> = (args: ICartSuccessModalProps) => {
    const [visible, setVisible] = useState(false)

    return (
        <>
            <Button onClick={() => setVisible(!visible)} type='primary'>
                Open Modal
            </Button>
            <CartSuccessModal {...args} onClose={() => setVisible(false)} visible={visible} />
        </>
    )
}

export const CartSuccessModalDefault = Template.bind({})
CartSuccessModalDefault.args = {
    wordings: {
        youReceived: 'You Received',
        transaction: 'Transaction',
        viewMyNft: 'View My NFT',
        close: 'Close',
        buyNftPartialFail:
            "Some NFTs can't be purchased because they may have already been sold or the listings have been cancelled",
    },
    nftList: [
        {
            collectionAddress: '0x0000000000000000000000000000000000000000',
            collectionName: 'Sample collection',
            dataTestID: {
                container: '',
                image: '',
            },
            listingId: 'listing-1',
            nftId: 'nft-1',
            name: 'Sample item #1',
            nftPrice: {
                currency: CurrencyType.WETH,
                price: 10,
            },
            src: 'https://placehold.co/200x300.png',
            tokenId: '1',
        },
    ],
    txHash: '0x0000000000000000000000000000000000000000000000000000000000000000',
    dataTestID: {
        txHash: 'button-transaction-received-modal',
        itemContainer: 'div-item-received-modal',
        modalContainer: 'div-received-modal',
    },
}

import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import { ListingModal, IListingModalProps } from './ListingModal'

export default {
    title: 'organisms/ListingModal',
    component: ListingModal,
    argTypes: {},
} as Meta

const Template: StoryFn<IListingModalProps> = (args) => {
    const [visible, setVisible] = useState(false)
    return (
        <div className='w-full'>
            <Button onClick={() => setVisible(!visible)} type='primary'>
                Open
            </Button>
            <ListingModal {...args} onClose={() => setVisible(false)} visible={visible} />
        </div>
    )
}
export const DefaultListingModal = Template.bind({})
DefaultListingModal.storyName = 'ListingModal'
DefaultListingModal.args = {
    visible: false,
    nftDetail: {
        src: 'https://placehold.co/400x400.png',
        srcType: 'IMAGE',
        name: 'Sample item #1',
        collectionName: 'Sample collection',
        isVerify: true,
        ownedTotal: 2,
        royaltyFee: 5,
        platformFee: 2.5,
    },
    platformFeeCurrency: 'WETH',
    royaltyFeeCurrency: 'WETH',
    termAndConditionLink: 'https://example.com/terms',
    onSubmit: (price, currency, quantity, date) => {
        console.log('submit listing', { price, currency, quantity, date })
    },
    currencyList: [
        {
            id: '1',
            name: 'Wrapped Ether',
            symbol: 'WETH',
            contract_address: '0x0000000000000000000000000000000000000001',
            currency_image: 'https://placehold.co/20x20/png',
        },
        {
            id: '2',
            name: 'USD Coin',
            symbol: 'USDC',
            contract_address: '0x0000000000000000000000000000000000000002',
            currency_image: 'https://placehold.co/20x20/png',
        },
    ],
    timeObjCalculate: {
        '1D': {
            value: 1,
            type: 'day',
        },
        '1W': {
            value: 1,
            type: 'week',
        },
        '1M': {
            value: 1,
            type: 'month',
        },
        '3M': {
            value: 3,
            type: 'month',
        },
    },
    timeList: [
        { key: '1D', name: '1 Day' },
        { key: '1W', name: '1 Week' },
        { key: '1M', name: '1 Month' },
        { key: '3M', name: '3 Months' },
    ],
    wordings: {
        title: 'Listing NFT',
        available: 'Available',
        setPrice: 'Set a price',
        quantity: 'Quantity',
        duration: 'Duration',
        expireDate: 'Expiration date',
        summary: 'Summary',
        listingPrice: 'Listing price',
        platformFee: 'Platform Fee',
        royaltyFee: 'Royalty Fee',
        totalEarning: 'Total Earning',
        agree: 'I agree to the <0>terms and conditions</0> as set out by the user agreement.',
        cancelButton: 'Cancel',
        submitButton: 'Listing',
    },
}

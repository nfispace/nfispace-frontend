import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import { MakeOfferModal, IMakeOfferModalProps } from './MakeOfferModal'

export default {
    title: 'organisms/MakeOfferModal',
    component: MakeOfferModal,
    argTypes: {},
} as Meta

const Template: StoryFn<IMakeOfferModalProps> = (args) => {
    const [visible, setVisible] = useState(false)
    return (
        <div className='w-full'>
            <Button onClick={() => setVisible(!visible)} type='primary'>
                Open
            </Button>
            <MakeOfferModal {...args} onClose={() => setVisible(false)} visible={visible} />
        </div>
    )
}
export const DefaultMakeOfferModal = Template.bind({})
DefaultMakeOfferModal.storyName = 'Make Offer Modal'
DefaultMakeOfferModal.args = {
    visible: false,
    nftDetail: {
        src: 'https://placehold.co/400x400.png',
        srcType: 'IMAGE',
        name: 'Sample item #1',
        collectionName: 'Sample collection',
        isVerify: true,
    },
    disableSubmit: false,
    termConditionLink: 'https://example.com/terms',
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
    onSubmit: (value) => {
        console.log('submit offer', value)
    },
    estimateCurrency: 'USD',
    estimatePrice: 20,
    total: 10,
    totalCurrency: 'WETH',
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
    userBalance: {
        WETH: 200,
        USDC: 500,
    },
    timeList: [
        { key: '1D', name: '1 Day' },
        { key: '1W', name: '1 Week' },
        { key: '1M', name: '1 Month' },
        { key: '3M', name: '3 Months' },
    ],
    wordings: {
        title: 'Make NFT Offer',
        setPrice: 'Set a Price',
        duration: 'Duration',
        expireDate: 'Expiration date',
        total: 'Total',
        agree: 'I agree to the',
        walletBalance: 'Wallet Balance',
        cancelButton: 'Cancel',
        submitButton: 'Make Offer',
    },
}

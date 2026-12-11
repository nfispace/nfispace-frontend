import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import { ISweepFloorSummaryModalProps, SweepFloorSummaryModal } from './SweepFloorSummaryModal'

export default {
    title: 'organisms/SweepFloorSummaryModal',
    component: SweepFloorSummaryModal,
} as Meta

const Template: StoryFn<ISweepFloorSummaryModalProps> = (args) => {
    const [visible, setVisible] = useState(false)

    return (
        <>
            <Button onClick={() => setVisible(!visible)} type='primary'>
                Open Modal
            </Button>
            <SweepFloorSummaryModal {...args} onClose={() => setVisible(false)} visible={visible} />
        </>
    )
}

export const SweepFloorSummaryModalDefault = Template.bind({})
SweepFloorSummaryModalDefault.args = {
    title: <p className='typo-h3-semi text-colors-text-primary'>Summary</p>,
    wordings: {
        floorPrice: 'Floor price',
        items: 'Items',
        total: 'Total',
        agree: 'I agree to the <0>terms and conditions</0> as set out by the user agreement.',
        buy: 'Buy',
        cancel: 'Cancel',
        insufficientBalance: 'Insufficient balance',
    },
    nftList: [
        {
            name: 'Sample item #1',
            image: 'https://placehold.co/80x80.png',
            price: { price: '12.5', currency: 'WETH', usd: '37,500.00' },
        },
        {
            name: 'Sample item #2',
            image: 'https://placehold.co/80x80.png',
            price: { price: '13.24', currency: 'WETH', usd: '39,720.00' },
        },
    ],
    total: {
        price: 25.74,
        currency: 'WETH',
    },
    termAndConditionLink: 'https://example.com/terms',
    isBalanceInsufficient: false,
    onSubmit: () => {
        console.log('buy')
    },
}

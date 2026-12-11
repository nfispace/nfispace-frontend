import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import { MintModal, type IMintModalProps } from './MintModal'

export default {
    title: 'organisms/MintModal',
    component: MintModal,
} as Meta

const Template: StoryFn<IMintModalProps> = (args) => {
    const [visible, setVisible] = useState(false)

    return (
        <>
            <Button onClick={() => setVisible(!visible)} type='primary'>
                Open Modal
            </Button>
            <MintModal {...args} onClose={() => setVisible(false)} visible={visible} />
        </>
    )
}

export const MintModalDefault = Template.bind({})
MintModalDefault.storyName = 'MintModalDefault'
MintModalDefault.args = {
    title: 'Mint',
    dropImage: 'https://placehold.co/400x400.png',
    dropName: 'Sample drop',
    collectionName: 'Sample collection',
    isVerify: true,
    amount: 10,
    mintingFee: '0.001',
    mintingFeeCurrency: 'WETH',
    totalPrice: '0.1',
    totalPriceCurrency: 'WETH',
    estimateTotalUSD: '10.23',
    estimateMintingFeeUSD: 0.1,
    termAndConditionLink: 'https://example.com/terms',
    wordings: {
        agreement: 'I agree to the <0>terms and conditions</0> as set out by the user agreement.',
        amount: 'Amount',
        cancel: 'Cancel',
        mint: 'Mint',
        mintingPrice: 'Minting price',
        mintingFee: 'Minting fee',
        insufficientBalance: 'Insufficient balance',
    },
    isBalanceInsufficient: true,
    onSubmit: () => {
        console.log('mint')
    },
}

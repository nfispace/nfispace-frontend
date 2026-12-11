import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import { ISweepFloorSuccessModalProps, SweepFloorSuccessModal } from './SweepFloorSuccessModal'

export default {
    title: 'organisms/SweepFloorSuccessModal',
    component: SweepFloorSuccessModal,
} as Meta

const Template: StoryFn<ISweepFloorSuccessModalProps> = (args: ISweepFloorSuccessModalProps) => {
    const [visible, setVisible] = useState(false)

    return (
        <>
            <Button onClick={() => setVisible(!visible)} type='primary'>
                Open Modal
            </Button>
            <SweepFloorSuccessModal {...args} onClose={() => setVisible(false)} visible={visible} />
        </>
    )
}

export const SweepFloorSuccessModalDefault = Template.bind({})
export const SweepFloorSuccessModalPartialFail = Template.bind({})
SweepFloorSuccessModalDefault.args = {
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
            token_id: '1',
            name: 'fail',
        },
        {
            token_id: '2',
            name: 'success',
        },
    ],
    txHash: '0x7856429396788556614486529881176587932145672151624497745778263156',
}

SweepFloorSuccessModalPartialFail.args = {
    wordings: {
        youReceived: 'You Received',
        transaction: 'Transaction',
        viewMyNft: 'View My NFT',
        close: 'Close',
        buyNftPartialFail:
            "Some NFTs can't be purchased because they may have already been sold or the listings have been cancelled",
    },
    txHash: '0x7856429396788556614486529881176587932145672151624497745778263156',
    nftList: [
        {
            token_id: '1',
            name: 'fail',
        },
        {
            token_id: '2',
            name: 'success',
        },
    ],
    failTokenIDs: ['1'],
}

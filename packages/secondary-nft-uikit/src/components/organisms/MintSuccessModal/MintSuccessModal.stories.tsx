import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import { IMintSuccessModalProps, MintSuccessModal } from './MintSuccessModal'

export default {
    title: 'organisms/MintSuccessModal',
    component: MintSuccessModal,
} as Meta

const Template: StoryFn<IMintSuccessModalProps> = (args: IMintSuccessModalProps) => {
    const [visible, setVisible] = useState(false)

    return (
        <>
            <Button onClick={() => setVisible(!visible)} type='primary'>
                Open Modal
            </Button>
            <MintSuccessModal {...args} onClose={() => setVisible(false)} visible={visible} />
        </>
    )
}

export const MintSuccessModalDefault = Template.bind({})
MintSuccessModalDefault.storyName = 'MintSuccessModalDefault'
MintSuccessModalDefault.args = {
    tokenReceiveImage:
        'https://images.unsplash.com/photo-1639843906796-a2c47fc24330?q=80&w=2865&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    itemCount: 10,
    wordings: {
        mintComplete: 'Your mint is complete',
        dropMultiNftReceived: 'NFTs received',
        dropSingleNftReceived: 'NFT received',
        dropMintSuccessfulDesc: 'You minted 10 item from the <0>Example NFT</0> for 30 WETH',
        viewNft: 'View Nft',
        viewNfts: 'View Nfts',
    },
}

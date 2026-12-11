import type { Meta, StoryFn } from '@storybook/react'

import NFTDropFooter, { INFTDropFooterProps } from './NFTDropFooter'

export default {
    title: 'organisms/NFTDropFooter',
    component: NFTDropFooter,
    argTypes: {},
} as Meta

const Template: StoryFn<INFTDropFooterProps> = (args) => (
    <div className='flex h-[200px] items-center'>
        <NFTDropFooter {...args} />
    </div>
)
export const DefaultNFTDropFooter = Template.bind({})
DefaultNFTDropFooter.storyName = 'Default NFT Drop Footer'
DefaultNFTDropFooter.args = {
    wordings: {
        mint: 'Mint',
        mintPrice: 'Mint Price',
    },
    mint: {
        price: '0.01',
        currency: 'WETH',
        amount: 1,
        remaining: 10,
    },
    maxMintAmount: 5,
    disabledMintButton: false,
    onChangeMintingAmount: (amount) => {
        console.log('minting amount', amount)
    },
    onClickMint: () => {
        console.log('mint')
    },
}

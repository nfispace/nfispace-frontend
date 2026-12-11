import type { Meta, StoryFn } from '@storybook/react'

import type { IMintButtonStage } from './MintButtonStage'
import MintButtonStage from './MintButtonStage'

export default {
    title: 'organisms/MintButtonStage',
    component: MintButtonStage,
    argTypes: {
        dropStatus: {
            options: ['MINTING_NOW', 'MINT_ENDED', 'UPCOMING', 'SOLD_OUT'],
            control: { type: 'radio' },
        },
    },
} as Meta

const Template: StoryFn<IMintButtonStage> = (args) => <MintButtonStage {...args} />

export const DefaultMintButtonStage = Template.bind({})
DefaultMintButtonStage.storyName = 'MintButtonStage'
DefaultMintButtonStage.args = {
    dropStatus: 'MINTING_NOW',
    tokenStandard: 'ERC-721',
    estimate: {
        price: '1.45',
        currency: '$',
    },
    mint: {
        price: '0.01',
        currency: 'WETH',
        amount: 1,
        remaining: 3,
        limit: 5,
    },
    wordings: {
        mintingNowTitle: 'Public stage',
        tokenStandard: 'Token standard',
        mintPrice: 'Mint price',
        mintSoldOut: 'Mint sold out',
        mintSoldOutescription: 'All items were minted',
        mintEnd: 'Mint ended',
        mintEndDescription: 'The mint duration has ended',
        connectWalletButton: 'Connect wallet',
        mintButton: 'Mint',
        viewCollectionButton: 'View collection',
        notEligible: 'You are not eligible for this mint stage',
        remainingQuota: 'Remaining quota',
        mintDurationEnded: 'The mint duration has ended',
        mintStart: 'Mint starts soon',
        allItemMinted: 'All items were minted',
    },
    maxMintAmount: 5,
    disabledMintButton: false,
    isEligible: true,
    isLoggedIn: true,
    isLimit: true,
    onChangeMintingAmount: (amount) => {
        console.log('minting amount', amount)
    },
    onClickMint: () => {
        console.log('mint')
    },
    onClickViewCollection: () => {
        console.log('view collection')
    },
}

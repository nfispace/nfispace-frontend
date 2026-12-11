import type { Meta, StoryFn } from '@storybook/react'

import type { IMintSchedule } from './MintSchedule'
import MintSchedule from './MintSchedule'

export default {
    title: 'organisms/MintSchedule',
    component: MintSchedule,
    argTypes: {
        dropStatus: {
            options: ['MINTING_NOW', 'MINT_ENDED', 'UPCOMING', 'SOLD_OUT'],
            control: { type: 'radio' },
        },
    },
} as Meta

const now = Math.floor(Date.now() / 1000)
const day = 24 * 60 * 60

const Template: StoryFn<IMintSchedule> = (args) => <MintSchedule {...args} />

export const DefaultMintSchedule = Template.bind({})
DefaultMintSchedule.storyName = 'MintSchedule'
DefaultMintSchedule.args = {
    wordings: {
        title: 'Mint schedule',
        mintPrice: 'Mint price',
        limitPerWallet: 'Limit per wallet',
        publicSchedule: 'Public schedule',
        ended: 'Ended',
        eligible: 'Eligible',
        notEligible: 'Not eligible',
    },
    dropStatus: 'MINTING_NOW',
    isLoggedIn: true,
    publicRoundRemaining: 100,
    dropEventRound: [
        {
            round_id: 'round-1',
            round_name: 'Allowlist round',
            is_public_round: false,
            start_time: now - 3 * day,
            end_time: now - day,
            has_end_time: true,
            is_limit: true,
            limit: 2,
            minting_price: { price: 0.005, symbol: 'WETH' },
        },
        {
            round_id: 'round-2',
            is_public_round: true,
            start_time: now - day,
            end_time: now + 2 * day,
            has_end_time: true,
            is_limit: true,
            limit: 5,
            minting_price: { price: 0.01, symbol: 'WETH' },
        },
    ],
    nftDropWhitelistAddressItem: [
        {
            round_id: 'round-1',
            wallet_address: '0x0000000000000000000000000000000000000000',
            is_active: true,
            remaining: 2,
        },
    ],
}

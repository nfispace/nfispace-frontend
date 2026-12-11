import type { Meta, StoryFn } from '@storybook/react'

import type { IDescriptionProps } from './Description'
import Descriptions from './Description'

export default {
    title: 'molecules/Descriptions',
    component: Descriptions,
    argTypes: {},
} as Meta

const Template: StoryFn<IDescriptionProps> = (args) => <Descriptions {...args} />

export const DefaultDescriptions = Template.bind({})
DefaultDescriptions.storyName = 'Description Section'
DefaultDescriptions.args = {
    title: 'Description',
    descriptions: [
        "<p>The Orbitians</p><p>is a collection of 10,000 unique NFTs on an EVM chain,</p><p>There are all sorts of beings in the NFT Universe. The most advanced and friendly of the bunch are Orbitians.</p> <p>They live in a metal space machines, high up in the sky and only have one foot on Earth. These Orbitians are a peaceful race, but they have been at war with a group of invaders for many generations. The invaders are called Upside-Downs, because of their inverted bodies that live on the ground, yet do not know any other way to be. Upside-Downs believe that they will be able to win this war if they could only get an eye into Orbitian territory, so they've taken to make human beings their target.</p>",
        "They live in a metal space machines, high up in the sky and only have one foot on Earth. These Orbitians are a peaceful race, but they have been at war with a group of invaders for many generations. The invaders are called Upside-Downs, because of their inverted bodies that live on the ground, yet do not know any other way to be. Upside-Downs believe that they will be able to win this war if they could only get an eye into Orbitian territory, so they've taken to make human beings their target.",
    ],
    width: 'w-[674px]',
}

export const TermAndCondition = Template.bind({})
TermAndCondition.storyName = 'Terms And Condition'
TermAndCondition.args = {
    title: 'Terms and Condition',
    descriptions: [
        "1. This NFT minting or airdrop activity (“Activity”) shall be effective during such period as (i) stated on the Activity webpage; or (ii) determined by the OKX Wallet or, if the Activity organizer is a third party, such organizer (both OKX Wallet and such third party organizer referred to as “Organizer”) in their full discretion (“Activity Period”). 2. NFTs shall be minted and/or distributed/airdropped (as applicable) to the user’s wallet address during the Activity Period or at such other time to be determined by the Organizer, including after the Activity Period upon completion of steps as set forth on the Activity webpage. 3. Each of OKX Wallet and the Organizer reserves the right to exclude any user or wallet address from participating in this Activity. 4. Without prejudice to the foregoing, each of OKX Wallet and the Organizer also reserves the right to withhold NFTs from and revoke the eligibility of any user or wallet address to participate in this Activity whom it reasonably suspects is engaging in dishonest or abusive conduct, including but not limited to circumstances where users engage in money-laundering or wash trades, or engage in any other illegal, fraudulent or harmful activity. Users and/or wallet address(es) reasonably suspected of engaging in such conduct may be banned from participating in any future campaigns on OKX Wallet's website and/or platform. 5. By participating in the Activity, users agree to be bound by the OKX Web3 Ecosystem Terms of Service and OKX Web3 Ecosystem Privacy Policy.",
    ],
    width: 'w-[969px]',
}

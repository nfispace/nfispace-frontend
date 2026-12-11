import type { Meta, StoryFn } from '@storybook/react'

import DropStatus, { IDropStatusProps } from './DropStatus'

export default {
    title: 'molecules/DropStatus',
    component: DropStatus,
    argTypes: {},
} as Meta

const Template: StoryFn<IDropStatusProps> = (args) => <DropStatus {...args} />

export const DropStatusLive = Template.bind({})
DropStatusLive.storyName = 'Live'
DropStatusLive.args = {
    dropStatus: 'MINTING_NOW',
    wordings: {
        mintingNow: 'Minting Now',
        mintEnded: 'Mint Ended',
        upcoming: 'Upcoming',
    },
}

export const DropStatusLiveEnded = Template.bind({})
DropStatusLiveEnded.storyName = 'Live Ended'
DropStatusLiveEnded.args = {
    dropStatus: 'MINT_ENDED',
    wordings: {
        mintingNow: 'Minting Now',
        mintEnded: 'Mint Ended',
        upcoming: 'Upcoming',
    },
}

import type { Meta, StoryFn } from '@storybook/react'

import ProgressBar, { type IProgressBar } from './ProgressBar'

export default {
    title: 'molecules/ProgressBar',
    component: ProgressBar,
} as Meta

const Template: StoryFn<IProgressBar> = (args: IProgressBar) => (
    <div className='flex h-20 w-full items-center bg-black p-10'>
        <ProgressBar {...args} />
    </div>
)

export const DefaultProgressBar = Template.bind({})
DefaultProgressBar.storyName = 'Default'
DefaultProgressBar.args = {
    minted: 20,
    total: 100,
    dropStatus: 'MINTING_NOW',
    wordings: {
        of: 'of',
        minted: 'minted',
        mintEnded: 'Mint ended',
        itemMinted: 'Items minted',
        availableItem: 'Available items',
    },
}

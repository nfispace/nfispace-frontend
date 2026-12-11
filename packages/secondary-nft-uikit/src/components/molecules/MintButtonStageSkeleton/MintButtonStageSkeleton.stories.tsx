import type { Meta, StoryFn } from '@storybook/react'

import MintButtonStageSkeleton from './MintButtonStageSkeleton'

export default {
    title: 'molecules/MintButtonStageSkeleton',
    component: MintButtonStageSkeleton,
} as Meta

const Template: StoryFn = (args) => <MintButtonStageSkeleton {...args} />
export const DefaultMintButtonStageSkeleton = Template.bind({})
DefaultMintButtonStageSkeleton.storyName = 'MintButtonStageSkeleton'
DefaultMintButtonStageSkeleton.args = {}

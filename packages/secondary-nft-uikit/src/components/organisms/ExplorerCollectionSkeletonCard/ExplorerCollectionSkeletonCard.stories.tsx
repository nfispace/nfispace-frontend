import type { Meta, StoryFn } from '@storybook/react'

import { ExplorerCollectionSkeletonCard } from './ExplorerCollectionSkeletonCard'

export default {
    title: 'organisms/ExplorerCollectionSkeletonCard',
    component: ExplorerCollectionSkeletonCard,
    argTypes: {},
} as Meta

const Template: StoryFn = (args) => <ExplorerCollectionSkeletonCard {...args} />
export const DefaultExplorerCollectionSkeletonCard = Template.bind({})
DefaultExplorerCollectionSkeletonCard.storyName = 'ExplorerCollectionSkeletonCard'
DefaultExplorerCollectionSkeletonCard.args = {}

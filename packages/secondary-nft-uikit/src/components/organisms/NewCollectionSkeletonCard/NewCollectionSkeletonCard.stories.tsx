import type { Meta, StoryFn } from '@storybook/react'

import NewCollectionSkeletonCard from './NewCollectionSkeletonCard'

export default {
    title: 'organisms/NewCollectionSkeletonCard',
    component: NewCollectionSkeletonCard,
    argTypes: {},
} as Meta

const Template: StoryFn = (args) => <NewCollectionSkeletonCard {...args} />
export const DefaultNewCollectionSkeletonCard = Template.bind({})
DefaultNewCollectionSkeletonCard.storyName = 'NewCollectionSkeletonCard'
DefaultNewCollectionSkeletonCard.args = {}

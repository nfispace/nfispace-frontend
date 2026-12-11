import type { Meta, StoryFn } from '@storybook/react'

import type { INewCollectionCardProps } from './NewCollectionCard'
import { NewCollectionCard } from './NewCollectionCard'

export default {
    title: 'organisms/NewCollectionCard',
    component: NewCollectionCard,
    argTypes: {},
} as Meta

const Template: StoryFn<INewCollectionCardProps> = (args) => <NewCollectionCard {...args} />

export const DefaultNewCollectionCard = Template.bind({})
DefaultNewCollectionCard.storyName = 'Default New Collection Card'
DefaultNewCollectionCard.args = {
    wordings: {
        collectionName: 'Demo',
        supply: 'Supply',
        floorPrice: 'Floor price',
        unit: 'WETH',
    },
    supply: 100,
    floorPrice: 1.0,
    imageSrc: 'https://placehold.co/600x400.png',
}

import type { Meta, StoryFn } from '@storybook/react'

import ExplorerCollectionCard, { IExplorerCollectionCardProps } from './ExplorerCollectionCard'

export default {
    title: 'organisms/ExplorerCollectionCard',
    component: ExplorerCollectionCard,
    argTypes: {},
} as Meta

const Template: StoryFn<IExplorerCollectionCardProps> = (args) => <ExplorerCollectionCard {...args} />
export const DefaultExplorerCollectionCard = Template.bind({})
DefaultExplorerCollectionCard.storyName = 'ExplorerCollectionCard'
DefaultExplorerCollectionCard.args = {
    background: 'https://placehold.co/800x600.png',
    cover: 'https://placehold.co/200x200.png',
    name: 'Sample collection',
    volume: 1,
    floorPrice: 0.1,
    wordings: {
        volume: 'Volume',
        floorPrice: 'Floor Price',
        volumeCurrency: 'WETH',
        floorPriceCurrency: 'WETH',
    },
    link: 'https://example.com',
}

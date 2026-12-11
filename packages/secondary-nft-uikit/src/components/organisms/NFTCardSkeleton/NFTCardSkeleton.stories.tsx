import type { Meta, StoryFn } from '@storybook/react'

import NFTCardSkeletonCard from './NFTCardSkeleton'

export default {
    title: 'organisms/NFTCardSkeletonCard',
    component: NFTCardSkeletonCard,
    argTypes: {},
} as Meta

const Template: StoryFn = (args) => {
    return (
        <div className='relative h-[10vh] w-[30vw]'>
            <div className='aspect-[256/300] h-full w-full'>
                <NFTCardSkeletonCard {...args} />
            </div>
        </div>
    )
}
export const DefaultNFTCardSkeletonCard = Template.bind({})
DefaultNFTCardSkeletonCard.storyName = 'NFT Card Skeleton Card'
DefaultNFTCardSkeletonCard.args = {}

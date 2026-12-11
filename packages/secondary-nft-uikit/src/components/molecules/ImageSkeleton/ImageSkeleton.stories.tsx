import type { Meta, StoryFn } from '@storybook/react'

import ImageSkeleton from './ImageSkeleton'

export default {
    title: 'organisms/ImageSkeleton',
    component: ImageSkeleton,
    argTypes: {},
} as Meta

const Template: StoryFn = (args) => <ImageSkeleton {...args} />
export const DefaultImageSkeleton = Template.bind({})
DefaultImageSkeleton.storyName = 'ImageSkeleton'
DefaultImageSkeleton.args = {}

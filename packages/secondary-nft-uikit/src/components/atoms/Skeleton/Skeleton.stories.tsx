import type { Meta, StoryFn } from '@storybook/react'

import type { ISkeleton } from './Skeleton'
import { Skeleton } from './Skeleton'

export default {
    title: 'atoms/Skeleton',
    component: Skeleton,
    argTypes: {
        type: {
            options: ['circle', 'square'],
            control: { type: 'radio' },
        },
    },
} as Meta

const Template: StoryFn<ISkeleton> = (args) => <Skeleton {...args} />

export const DefaultSkeleton = Template.bind({})
DefaultSkeleton.storyName = 'Default'
DefaultSkeleton.args = {
    type: 'circle',
    active: true,
    height: 40,
    size: 40,
}

export const InputSkeleton = Template.bind({})
InputSkeleton.storyName = 'Input Skeleton'
InputSkeleton.args = {
    type: 'square',
    active: true,
    height: 10,
}

export const TextAreaSkeleton = Template.bind({})
TextAreaSkeleton.storyName = 'Text Area Skeleton'
TextAreaSkeleton.args = {
    type: 'square',
    active: true,
    height: 40,
}

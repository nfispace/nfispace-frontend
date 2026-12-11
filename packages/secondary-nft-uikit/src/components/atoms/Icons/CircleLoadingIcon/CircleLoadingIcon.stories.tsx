import type { Meta, StoryFn } from '@storybook/react'

import { CircleLoadingIcon } from './CircleLoadingIcon'

export default {
    title: 'atoms/Icon/CircleLoadingIcon',
    component: CircleLoadingIcon,
} as Meta

const Template: StoryFn = () => <CircleLoadingIcon />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'CircleLoadingIcon'

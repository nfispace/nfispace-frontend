import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { TagIcon } from './TagIcon'

export default {
    title: 'atoms/Icon/TagIcon',
    component: TagIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <TagIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'TagIcon Icon'
DefaultIcon.args = {
    color: '#1A1A1A',
    size: 24,
}

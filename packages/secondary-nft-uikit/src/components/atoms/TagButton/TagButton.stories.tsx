import type { Meta, StoryFn } from '@storybook/react'

import type { ITagButtonProps } from './TagButton'
import TagButton from './TagButton'

export default {
    title: 'atoms/TagButton',
    component: TagButton,
    argTypes: {},
} as Meta

const Template: StoryFn<ITagButtonProps> = (args) => <TagButton {...args} />

export const DefaultTagButton = Template.bind({})
DefaultTagButton.storyName = 'Default'
DefaultTagButton.args = {
    context: 'tag button',
}

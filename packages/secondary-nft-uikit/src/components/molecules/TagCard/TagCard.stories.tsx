import type { Meta, StoryFn } from '@storybook/react'

import type { ITagCard } from './TagCard'
import { ITagCardType, TagCard } from './TagCard'

export default {
    title: 'molecules/TagCard',
    component: TagCard,
} as Meta

const Template: StoryFn<ITagCard> = (args) => <TagCard {...args} />

export const DefaultTagCard = Template.bind({})
DefaultTagCard.storyName = 'Default'
DefaultTagCard.args = {
    text: 300,
    type: ITagCardType.EDITION,
}

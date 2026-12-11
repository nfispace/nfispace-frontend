import type { Meta, StoryFn } from '@storybook/react'

import { TagIcon } from '../../atoms/Icons/TagIcon/TagIcon'
import type { IContainerCollapsesProps } from './ContainerCollapse'
import ContainerCollapses from './ContainerCollapse'

export default {
    title: 'molecules/ContainerCollapses',
    component: ContainerCollapses,
    argTypes: {},
} as Meta

const Template: StoryFn<IContainerCollapsesProps> = (args) => <ContainerCollapses {...args} />

export const DefaultContainerCollapses = Template.bind({})
DefaultContainerCollapses.storyName = 'Container default'
DefaultContainerCollapses.args = {
    wordings: { title: 'Listing', empty: 'No data' },
    iconTitle: <TagIcon color='var(--colors-text-on-brand)' size={16} />,
    isShow: false,
    children: <div>data table mock</div>,
}

export const ExpandContainerCollapses = Template.bind({})
ExpandContainerCollapses.storyName = 'Container expand'
ExpandContainerCollapses.args = {
    wordings: { title: 'Listing', empty: 'No data' },
    iconTitle: <TagIcon color='var(--colors-text-on-brand)' size={16} />,
    isShow: true,
    children: <div>data table mock</div>,
}

export const EmptyContainerCollapses = Template.bind({})
EmptyContainerCollapses.storyName = 'Container empty'
EmptyContainerCollapses.args = {
    wordings: { title: 'Listing', empty: 'No data' },
    iconTitle: <TagIcon color='var(--colors-text-on-brand)' size={16} />,
    isShow: true,
    isEmpty: true,
    children: undefined,
}

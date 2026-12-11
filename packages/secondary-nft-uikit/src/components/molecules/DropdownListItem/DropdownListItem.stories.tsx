import type { Meta, StoryFn } from '@storybook/react'

import { HistoryIcon } from '../../atoms/Icons/HistoryIcon/HistoryIcon'
import type { IDropdownListItemProps } from './DropdownListItem'
import DropdownListItem from './DropdownListItem'

export default {
    title: 'molecules/DropdownListItem',
    component: DropdownListItem,
    argTypes: {},
} as Meta

const Template: StoryFn<IDropdownListItemProps> = (args) => <DropdownListItem {...args} />

export const DefaultDropdownListItem = Template.bind({})
DefaultDropdownListItem.storyName = 'Default'
DefaultDropdownListItem.args = {
    width: 'w-[200px]',
    icon: <HistoryIcon size={20} />,
    wordings: { label: 'Placeholder' },
    disabled: false,
}

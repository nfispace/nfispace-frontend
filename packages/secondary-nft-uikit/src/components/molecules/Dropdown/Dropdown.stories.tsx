import type { Meta, StoryFn } from '@storybook/react'

import type { IDropdownProps } from './Dropdown'
import Dropdown from './Dropdown'

export default {
    title: 'molecules/Dropdown',
    component: Dropdown,
    argTypes: {},
} as Meta

const Template: StoryFn<IDropdownProps> = (args) => <Dropdown {...args} />

export const DefaultDropdown = Template.bind({})
DefaultDropdown.storyName = 'Default'
DefaultDropdown.args = {
    defaultValue: 'Newest',
    options: [
        { key: 'Newest', name: 'Newest' },
        { key: 'Oldest', name: 'Oldest' },
    ],
    onChange: (key) => console.log(key),
    widthFull: false,
}

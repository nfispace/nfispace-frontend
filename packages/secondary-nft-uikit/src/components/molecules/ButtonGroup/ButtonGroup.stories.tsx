import type { Meta, StoryFn } from '@storybook/react'

import type { IButtonGroupProps } from './ButtonGroup'
import ButtonGroup from './ButtonGroup'

export default {
    title: 'molecules/ButtonGroup',
    component: ButtonGroup,
    argTypes: {},
} as Meta

const Template: StoryFn<IButtonGroupProps> = (args) => <ButtonGroup {...args} />

export const DefaultButtonGroup = Template.bind({})
DefaultButtonGroup.storyName = 'Default'
DefaultButtonGroup.args = {
    tabs: [
        { name: 'no.1', key: '1' },
        { name: 'no.2', key: '2' },
        { name: 'no.3', key: '3' },
    ],
    onChange: (e) => {
        console.log(e.key)
    },
}

export const TabButtonGroup = Template.bind({})
TabButtonGroup.storyName = 'Tab'
TabButtonGroup.args = {
    type: 'TAB',
    tabs: [
        { name: 'no.1', key: '1' },
        { name: 'no.2', key: '2' },
        { name: 'no.3', key: '3' },
    ],
    onChange: (e) => {
        console.log(e.key)
    },
    activeTab: '1',
}

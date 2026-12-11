import type { Meta, StoryFn } from '@storybook/react'

import type { IFilterButtonProps } from './FilterButton'
import FilterButton from './FilterButton'

export default {
    title: 'molecules/FilterButton',
    component: FilterButton,
    argTypes: {},
} as Meta

const Template: StoryFn<IFilterButtonProps> = (args) => <FilterButton {...args} />
export const DefaultButton = Template.bind({})
DefaultButton.storyName = 'Default Filter Button'
DefaultButton.args = {
    type: 'default',
    disabled: false,
    wordings: {
        filter: 'Filter',
    },
    onClick: () => {
        alert('Default Filter Button')
    },
}

export const ActiveButton = Template.bind({})
ActiveButton.storyName = 'Active Filter Button'
ActiveButton.args = {
    type: 'active',
    disabled: false,
    wordings: {
        filter: 'Filter',
    },
    onClick: () => {
        alert('Active Filter Button')
    },
}

export const DisabledButton = Template.bind({})
DisabledButton.storyName = 'Disabled Filter Button'
DisabledButton.args = {
    disabled: true,
    wordings: {
        filter: 'Filter',
    },
}

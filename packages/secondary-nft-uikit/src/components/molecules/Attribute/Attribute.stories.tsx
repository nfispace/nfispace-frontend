import type { Meta, StoryFn } from '@storybook/react'

import type { IAttribute } from './Attribute'
import { Attribute } from './Attribute'

export default {
    title: 'molecules/Attribute',
    component: Attribute,
} as Meta

const Template: StoryFn<IAttribute> = (args) => <Attribute {...args} />

export const DefaultTitle = Template.bind({})
DefaultTitle.storyName = 'Default'
DefaultTitle.args = {
    name: 'Status',
    items: [
        {
            key: 'INT',
            name: 'Intelligence',
            total: 99,
            checked: false,
        },
        {
            key: 'AGI',
            name: 'Agility',
            total: 99,
            checked: false,
        },
        {
            key: 'VIT',
            name: 'Vitality',
            total: 99,
            checked: false,
        },
        {
            key: 'STR',
            name: 'Strength',
            total: 99,
            checked: false,
        },
        {
            key: 'DEX',
            name: 'Dexterity',
            total: 99,
            checked: false,
        },
        {
            key: 'LUX',
            name: 'Luck',
            total: 99,
            checked: false,
        },
    ],
    wordings: {
        searchAttribute: 'Search Attribute',
        nodata: 'No Data',
    },
}

import type { Meta, StoryFn } from '@storybook/react'

import { StoreIcon } from '../Icons/StoreIcon/StoreIcon'
import type { IButtonProps } from './Button'
import Button from './Button'

export default {
    title: 'atoms/Button',
    component: Button,
    argTypes: {
        type: {
            options: ['primary', 'secondary', 'tertiry', 'primary destructive', 'secondary destructive'],
            control: { type: 'select' },
        },
    },
} as Meta

const Template: StoryFn<IButtonProps> = (args) => <Button {...args} />

export const DefaultButton = Template.bind({})
DefaultButton.storyName = 'Default'
DefaultButton.args = {
    children: 'Button',
    type: 'primary',
    disabled: false,
}

export const SecondaryButton = Template.bind({})
SecondaryButton.storyName = 'Secondary Button'
SecondaryButton.args = {
    children: 'Button',
    type: 'secondary',
}

export const TertiryButton = Template.bind({})
TertiryButton.storyName = 'Tertiry Button'
TertiryButton.args = {
    children: 'Button',
    type: 'tertiry',
}

export const PrimaryDestructiveButton = Template.bind({})
PrimaryDestructiveButton.storyName = 'Primary Destructive Button'
PrimaryDestructiveButton.args = {
    children: 'Button',
    type: 'primary destructive',
}

export const SecondaryyDestructiveButton = Template.bind({})
SecondaryyDestructiveButton.storyName = 'Secondary Destructive Button'
SecondaryyDestructiveButton.args = {
    children: 'Button',
    type: 'secondary destructive',
}

export const ElementButton = Template.bind({})
ElementButton.storyName = 'Children Element Button'
ElementButton.args = {
    type: 'primary',
    children: (
        <div className='flex items-center justify-center p-1'>
            <StoreIcon />
            <p className='ml-1 text-gray-500'>WETH</p>
        </div>
    ),
}

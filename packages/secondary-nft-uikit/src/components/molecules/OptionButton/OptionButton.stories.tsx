import type { Meta, StoryFn } from '@storybook/react'

import type { IOptionButtonProps } from './OptionButton'
import OptionButton from './OptionButton'

export default {
    title: 'molecules/OptionButton',
    component: OptionButton,
    argTypes: {},
} as Meta

const Template: StoryFn<IOptionButtonProps> = (args) => <OptionButton {...args} />

export const OptionButtonWithCartFormatButtonCard = Template.bind({})
OptionButtonWithCartFormatButtonCard.storyName = 'OptionButton with cart icon & format button card'
OptionButtonWithCartFormatButtonCard.args = {
    type: 'cart',
    size: 'sm',
    onClick: () => {
        console.log('click!')
    },
}

export const OptionButtonWithCartFormatBuyCart = Template.bind({})
OptionButtonWithCartFormatBuyCart.storyName = 'OptionButton with cart icon & format buy cart'
OptionButtonWithCartFormatBuyCart.args = {
    type: 'cart',
    size: 'lg',
    onClick: () => {
        console.log('click!')
    },
}

export const OptionButtonWithEllipsisFormatButtonCard = Template.bind({})
OptionButtonWithEllipsisFormatButtonCard.storyName = 'OptionButton with ellipsis icon & format button card'
OptionButtonWithEllipsisFormatButtonCard.args = {
    type: 'ellipsis',
    size: 'sm',
    onClick: () => {
        console.log('click!')
    },
}

export const OptionButtonWithEllipsisFormatBuyCart = Template.bind({})
OptionButtonWithEllipsisFormatBuyCart.storyName = 'OptionButton with ellipsis icon & format buy cart'
OptionButtonWithEllipsisFormatBuyCart.args = {
    type: 'ellipsis',
    size: 'lg',
    onClick: () => {
        console.log('click!')
    },
}

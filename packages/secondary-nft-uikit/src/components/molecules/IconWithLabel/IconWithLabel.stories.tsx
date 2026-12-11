import type { Meta, StoryFn } from '@storybook/react'

import { StoreIcon } from '../../atoms/Icons/StoreIcon/StoreIcon'
import IconWithLabel, { IIconWithLabelProps } from './IconWithLabel'

export default {
    title: 'molecules/IconWithLabel',
    component: IconWithLabel,
    argTypes: {},
} as Meta

const Template: StoryFn<IIconWithLabelProps> = (args) => <IconWithLabel {...args} />
export const DefaultIconWithLabel = Template.bind({})
DefaultIconWithLabel.storyName = 'Default'
DefaultIconWithLabel.args = {
    label: <span>Sample label</span>,
    icon: <StoreIcon size={24} />,
}

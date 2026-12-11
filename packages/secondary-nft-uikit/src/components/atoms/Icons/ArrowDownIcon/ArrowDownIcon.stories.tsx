import type { Meta, StoryFn } from '@storybook/react'

import { ArrowDownIcon, IArrowDownIconProps } from './ArrowDownIcon'

export default {
    title: 'atoms/Icon/ArrowDownIcon',
    component: ArrowDownIcon,
} as Meta

const Template: StoryFn<IArrowDownIconProps> = (args: IArrowDownIconProps) => <ArrowDownIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'ArrowDownIcon'
DefaultIcon.args = {
    color: '#000000',
    size: 24,
}

import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { MinusIcon } from './MinusIcon'

export default {
    title: 'atoms/Icon/MinusIcon',
    component: MinusIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <MinusIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Minus Icon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { CheckIcon } from './CheckIcon'

export default {
    title: 'atoms/Icon/CheckIcon',
    component: CheckIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <CheckIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'CheckIcon'
DefaultIcon.args = {
    color: '#000000',
    size: 24,
}

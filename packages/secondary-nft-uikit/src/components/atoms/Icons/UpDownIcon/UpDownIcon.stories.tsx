import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { UpDownIcon } from './UpDownIcon'

export default {
    title: 'atoms/Icon/UpDownIcon',
    component: UpDownIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <UpDownIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'UpDownIcon'
DefaultIcon.args = {
    color: '#1A1A1A',
    size: 24,
}

import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { CancelIcon } from './CancelIcon'

export default {
    title: 'atoms/Icon/CancelIcon',
    component: CancelIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <CancelIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Cancel Icon'
DefaultIcon.args = {
    color: '#1A1A1A',
    size: 24,
}

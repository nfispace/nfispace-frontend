import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { TransferIcon } from './TransferIcon'

export default {
    title: 'atoms/Icon/TransferIcon',
    component: TransferIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <TransferIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'TransferIcon'
DefaultIcon.args = {
    color: '#1A1A1A',
    size: 24,
}

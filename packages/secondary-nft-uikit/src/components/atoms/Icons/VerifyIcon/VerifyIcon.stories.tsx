import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { VerifyIcon } from './VerifyIcon'

export default {
    title: 'atoms/Icon/VerifyIcon',
    component: VerifyIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <VerifyIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Verify Icon'
DefaultIcon.args = {
    size: 24,
}

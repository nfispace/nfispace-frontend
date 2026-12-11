import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { WarningToastIcon } from './WarningToastIcon'

export default {
    title: 'atoms/Icon/WarningToastIcon',
    component: WarningToastIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <WarningToastIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Verify Icon'
DefaultIcon.args = {
    size: 24,
}

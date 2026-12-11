import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { SuccessToastIcon } from './SuccessToastIcon'

export default {
    title: 'atoms/Icon/SuccessToastIcon',
    component: SuccessToastIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <SuccessToastIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Verify Icon'
DefaultIcon.args = {
    size: 24,
}

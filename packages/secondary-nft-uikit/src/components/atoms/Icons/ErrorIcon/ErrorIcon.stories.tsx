import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { ErrorIcon } from './ErrorIcon'

export default {
    title: 'atoms/Icon/ErrorIcon',
    component: ErrorIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <ErrorIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Error Icon'
DefaultIcon.args = {
    color: '#EF4444',
    size: 20,
}

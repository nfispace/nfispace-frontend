import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { CloseIcon } from './CloseIcon'

export default {
    title: 'atoms/Icon/CloseIcon',
    component: CloseIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <CloseIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Close Icon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

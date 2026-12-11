import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { OKXIcon } from './OKXIcon'

export default {
    title: 'atoms/Icon/OKXIcon',
    component: OKXIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <OKXIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'OKXIcon'
DefaultIcon.args = {
    size: 24,
}

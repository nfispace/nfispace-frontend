import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { EyeIcon } from './EyeIcon'

export default {
    title: 'atoms/Icon/EyeIcon',
    component: EyeIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <EyeIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'EyeIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

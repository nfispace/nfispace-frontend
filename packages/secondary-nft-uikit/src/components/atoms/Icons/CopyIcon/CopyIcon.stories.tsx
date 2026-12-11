import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { CopyIcon } from './CopyIcon'

export default {
    title: 'atoms/Icon/CopyIcon',
    component: CopyIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <CopyIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'CopyIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { PaperPlaneIcon } from './PaperPlaneIcon'

export default {
    title: 'atoms/Icon/PaperPlaneIcon',
    component: PaperPlaneIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <PaperPlaneIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'PaperPlaneIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

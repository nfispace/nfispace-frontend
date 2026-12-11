import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { ShareIcon } from './ShareIcon'

export default {
    title: 'atoms/Icon/ShareIcon',
    component: ShareIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <ShareIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Share Icon'
DefaultIcon.args = {
    size: 24,
}

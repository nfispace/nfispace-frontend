import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { DiscordIcon } from './DiscordIcon'

export default {
    title: 'atoms/Icon/DiscordIcon',
    component: DiscordIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <DiscordIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'DiscordIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

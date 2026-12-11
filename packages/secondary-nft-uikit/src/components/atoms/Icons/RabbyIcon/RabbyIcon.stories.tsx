import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { RabbyIcon } from './RabbyIcon'

export default {
    title: 'atoms/Icon/RabbyIcon',
    component: RabbyIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <RabbyIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'RabbyIcon'
DefaultIcon.args = {
    size: 24,
}

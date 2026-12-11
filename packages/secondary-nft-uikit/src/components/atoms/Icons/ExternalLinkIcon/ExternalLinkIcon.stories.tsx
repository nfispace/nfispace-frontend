import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { ExternalLinkIcon } from './ExternalLinkIcon'

export default {
    title: 'atoms/Icon/ExternalLinkIcon',
    component: ExternalLinkIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <ExternalLinkIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'ExternalLinkIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

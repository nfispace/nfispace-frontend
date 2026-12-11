import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { ExclamationIcon } from './ExclamationIcon'

export default {
    title: 'atoms/Icon/ExclamationIcon',
    component: ExclamationIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <ExclamationIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'ExclamationIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

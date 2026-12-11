import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { HistoryIcon } from './HistoryIcon'

export default {
    title: 'atoms/Icon/HistoryIcon',
    component: HistoryIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <HistoryIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Minus Icon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

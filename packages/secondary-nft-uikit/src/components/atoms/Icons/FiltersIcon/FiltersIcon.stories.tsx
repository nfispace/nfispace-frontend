import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { FiltersIcon } from './FiltersIcon'

export default {
    title: 'atoms/Icon/FiltersIcon',
    component: FiltersIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <FiltersIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'FiltersIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { MagnifyingGlassIcon } from './MagnifyingGlassIcon'

export default {
    title: 'atoms/Icon/MagnifyingGlassIcon',
    component: MagnifyingGlassIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <MagnifyingGlassIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Magnifying Glass Icon'
DefaultIcon.args = {
    size: 24,
}

import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { EllipsisIcon } from './EllipsisIcon'

export default {
    title: 'atoms/Icon/EllipsisIcon',
    component: EllipsisIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <EllipsisIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'EllipsisIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

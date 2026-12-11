import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { TrashCanCartIcon } from './TrashCanCartIcon'

export default {
    title: 'atoms/Icon/TrashCanCartIcon',
    component: TrashCanCartIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <TrashCanCartIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'TrashCanCartIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

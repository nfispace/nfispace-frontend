import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { CardIcon } from './CardIcon'

export default {
    title: 'atoms/Icon/CardIcon',
    component: CardIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <CardIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'CardIcon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

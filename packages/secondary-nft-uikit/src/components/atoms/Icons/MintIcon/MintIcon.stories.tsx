import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { MintIcon } from './MintIcon'

export default {
    title: 'atoms/Icon/MintIcon',
    component: MintIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <MintIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'MintIcon'
DefaultIcon.args = {
    size: 24,
}

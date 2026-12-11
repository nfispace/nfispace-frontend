import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { NoDataIcon } from './NoDataIcon'

export default {
    title: 'atoms/Icon/NoDataIcon',
    component: NoDataIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <NoDataIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'NoDataIcon'
DefaultIcon.args = {
    size: 24,
}

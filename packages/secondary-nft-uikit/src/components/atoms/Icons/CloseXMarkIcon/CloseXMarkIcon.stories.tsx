import type { Meta, StoryFn } from '@storybook/react'

import { CloseXMarkIcon, ICloseXMarkIconProps } from './CloseXMarkIcon'

export default {
    title: 'atoms/Icon/CloseXMarkIcon',
    component: CloseXMarkIcon,
} as Meta

const Template: StoryFn<ICloseXMarkIconProps> = (args: ICloseXMarkIconProps) => <CloseXMarkIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'CloseXMarkIcon'
DefaultIcon.args = {}

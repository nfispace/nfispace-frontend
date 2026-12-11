import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { DeleteToastIcon } from './DeleteToastIcon'

export default {
    title: 'atoms/Icon/DeleteToastIcon',
    component: DeleteToastIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <DeleteToastIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Verify Icon'
DefaultIcon.args = {
    size: 24,
}

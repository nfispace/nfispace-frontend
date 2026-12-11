import type { Meta, StoryFn } from '@storybook/react'

import { ISortToggleIconProps, SortToggleIcon } from './SortToggleIcon'

export default {
    title: 'atoms/Icon/SortToggleIcon',
    component: SortToggleIcon,
} as Meta

const Template: StoryFn<ISortToggleIconProps> = (args: ISortToggleIconProps) => <SortToggleIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'SortToggleIcon'
DefaultIcon.args = {
    size: 24,
    toggle: false,
}

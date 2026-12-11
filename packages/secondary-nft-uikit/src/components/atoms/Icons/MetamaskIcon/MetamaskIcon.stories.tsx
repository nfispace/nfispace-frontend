import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { MetamaskIcon } from './MetamaskIcon'

export default {
    title: 'atoms/Icon/MetamaskIcon',
    component: MetamaskIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <MetamaskIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'MetamaskIcon'
DefaultIcon.args = {
    size: 24,
}

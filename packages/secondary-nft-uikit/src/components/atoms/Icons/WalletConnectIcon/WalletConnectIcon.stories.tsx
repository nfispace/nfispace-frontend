import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { WalletConnectIcon } from './WalletConnectIcon'

export default {
    title: 'atoms/Icon/WalletConnectIcon',
    component: WalletConnectIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <WalletConnectIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'WalletConnectIcon'
DefaultIcon.args = {
    size: 24,
}

import type { Meta, StoryFn } from '@storybook/react'

import type { IInstallBadgeProps } from './InstallBadge'
import InstallBadge from './InstallBadge'

export default {
    title: 'atoms/InstallBadge',
    component: InstallBadge,
} as Meta

const Template: StoryFn<IInstallBadgeProps> = (args) => <InstallBadge {...args} />

export const DefaultInstallBadge = Template.bind({})
DefaultInstallBadge.storyName = 'Default'
DefaultInstallBadge.args = {
    wordings: {
        install: 'Installed',
    },
}

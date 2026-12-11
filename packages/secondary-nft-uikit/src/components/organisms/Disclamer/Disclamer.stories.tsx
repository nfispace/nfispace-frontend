import type { Meta, StoryFn } from '@storybook/react'

import type { IDisclamerProps } from './Disclamer'
import { Disclamer } from './Disclamer'

export default {
    title: 'organisms/Disclamer',
    component: Disclamer,
    argTypes: {},
} as Meta

const Template: StoryFn<IDisclamerProps> = (args) => <Disclamer {...args} />

export const DefaultDisclamer = Template.bind({})
DefaultDisclamer.storyName = 'Default Disclamer'
DefaultDisclamer.args = {
    wordings: {
        close: 'Close',
        disclamer: 'Disclamer',
        detail: 'Support only Metamask',
    },
    visible: true,
}

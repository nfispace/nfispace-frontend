import type { Meta, StoryFn } from '@storybook/react'

import type { IAccordion } from './Accordion'
import { Accordion } from './Accordion'

export default {
    title: 'molecules/Accordion',
    component: Accordion,
} as Meta

const Template: StoryFn<IAccordion> = (args) => <Accordion {...args} />

export const DefaultTitle = Template.bind({})
DefaultTitle.storyName = 'Default'
DefaultTitle.args = {
    label: 'Sample accordion',
    isShow: true,
    children: (
        <>
            <p>Sample accordion content</p>
        </>
    ),
}

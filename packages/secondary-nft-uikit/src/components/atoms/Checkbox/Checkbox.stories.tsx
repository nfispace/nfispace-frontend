import type { Meta, StoryFn } from '@storybook/react'

import type { ICheckBox } from './Checkbox'
import { Checkbox } from './Checkbox'

export default {
    title: 'atoms/Checkbox',
    component: Checkbox,
} as Meta

const Template: StoryFn<ICheckBox> = (args) => <Checkbox {...args} />

const GroupTemplate: StoryFn<ICheckBox> = (args) => {
    return (
        <div className='flex flex-col items-start justify-start gap-2'>
            {Array.from(Array(5))?.map((_, i) => <Checkbox {...args} key={`dev-${i}`} />)}
        </div>
    )
}

export const DefaultCheckoutModal = Template.bind({})
DefaultCheckoutModal.storyName = 'Default'
DefaultCheckoutModal.args = {
    checked: true,
    disabled: false,
    type: 'checkbox',
}

export const GroupDefaultCheckoutModal = GroupTemplate.bind({})
GroupDefaultCheckoutModal.storyName = 'Default'
GroupDefaultCheckoutModal.args = {
    disabled: false,
    type: 'checkbox',
}

export const DefaultRadioCheck = Template.bind({})
DefaultRadioCheck.storyName = 'Radio'
DefaultRadioCheck.args = {
    checked: true,
    disabled: false,
    type: 'radio',
}

export const DefaultMinusCheck = Template.bind({})
DefaultMinusCheck.storyName = 'Minus'
DefaultMinusCheck.args = {
    checked: true,
    disabled: false,
    type: 'minus',
}

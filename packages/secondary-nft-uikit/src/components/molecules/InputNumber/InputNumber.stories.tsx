import type { Meta, StoryFn } from '@storybook/react'

import InputNumber, { IInputNumberProps } from './InputNumber'

export default {
    title: 'molecules/InputNumber',
    component: InputNumber,
    argTypes: {},
} as Meta

const Template: StoryFn<IInputNumberProps> = (args) => <InputNumber {...args} />
export const DefaultInputNumber = Template.bind({})
DefaultInputNumber.storyName = 'Input Number'
DefaultInputNumber.args = {
    minValue: 1,
    maxValue: 10,
    defaultValue: 5,
    onChangeValue: (value: number) => {
        console.warn(value)
    },
}

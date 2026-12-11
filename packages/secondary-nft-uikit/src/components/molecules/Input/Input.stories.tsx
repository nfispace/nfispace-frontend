import type { Meta, StoryFn } from '@storybook/react'

import type { IInputProps } from './Input'
import Input from './Input'

export default {
    title: 'molecules/Input',
    component: Input,
    argTypes: {},
} as Meta

const Template: StoryFn<IInputProps> = (args) => <Input {...args} />

export const DefaultInput = Template.bind({})
DefaultInput.storyName = 'Default Input'
DefaultInput.args = {
    placeholder: 'Enter field',
    onChange: (e) => {
        console.log(e)
    },
    type: 'text',
    label: '',
    hint: '',
    regex: '',
    disabled: false,
    defaultValue: '',
}

export const DisabledInput = Template.bind({})
DisabledInput.storyName = 'Disabled Input'
DisabledInput.args = {
    placeholder: 'Enter field',
    onChange: (e) => {
        console.log(e)
    },
    type: 'text',
    disabled: true,
}

export const ErrorInput = Template.bind({})
ErrorInput.storyName = 'Invalid Input'
ErrorInput.args = {
    placeholder: 'Enter field',
    onChange: (e) => {
        console.log(e)
    },
    type: 'text',
    regex: '/[abc]/g',
    defaultValue: 'abcd',
}

export const InputWithLabel = Template.bind({})
InputWithLabel.storyName = 'Input with label'
InputWithLabel.args = {
    placeholder: 'Enter field',
    label: 'Label',
    onChange: (e) => {
        console.log(e)
    },
    type: 'text',
}

export const InputWithHint = Template.bind({})
InputWithHint.storyName = 'Input with hint'
InputWithHint.args = {
    placeholder: 'Enter field',
    hint: 'This is a hint text to help user.',
    onChange: (e) => {
        console.log(e)
    },
    type: 'text',
}

export const InputWithLabelAndHint = Template.bind({})
InputWithLabelAndHint.storyName = 'Input with label & hint'
InputWithLabelAndHint.args = {
    placeholder: 'Enter field',
    label: 'Label',
    hint: 'This is a hint text to help user.',
    onChange: (e) => {
        console.log(e)
    },
    type: 'text',
}

export const SearchInput = Template.bind({})
SearchInput.storyName = 'Search Input'
SearchInput.args = {
    placeholder: 'Search',
    onChange: (e) => {
        console.log(e)
    },
    type: 'search',
}

export const SearchInputWithLabel = Template.bind({})
SearchInputWithLabel.storyName = 'Search Input with label'
SearchInputWithLabel.args = {
    placeholder: 'Search',
    label: 'Label',
    onChange: (e) => {
        console.log(e)
    },
    type: 'search',
}

export const SearchInputWithHint = Template.bind({})
SearchInputWithHint.storyName = 'Search Input with hint'
SearchInputWithHint.args = {
    placeholder: 'Search',
    hint: 'This is a hint text to help user.',
    onChange: (e) => {
        console.log(e)
    },
    type: 'search',
}

export const SearchInputWithLabelAndHint = Template.bind({})
SearchInputWithLabelAndHint.storyName = 'Search Input with label & hint'
SearchInputWithLabelAndHint.args = {
    placeholder: 'Search',
    label: 'Label',
    hint: 'This is a hint text to help user.',
    onChange: (e) => {
        console.log(e)
    },
    type: 'search',
}

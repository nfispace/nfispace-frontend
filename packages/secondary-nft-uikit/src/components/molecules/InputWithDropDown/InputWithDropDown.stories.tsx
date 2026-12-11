import type { Meta, StoryFn } from '@storybook/react'

import type { IInputWithDropDownProps } from './InputWithDropDown'
import InputWithDropDown from './InputWithDropDown'

export default {
    title: 'molecules/InputWithDropDown',
    component: InputWithDropDown,
    argTypes: {},
} as Meta

const Template: StoryFn<IInputWithDropDownProps> = (args) => <InputWithDropDown {...args} />

export const DefaultInputWithDropDown = Template.bind({})
DefaultInputWithDropDown.storyName = 'Default InputWithDropDown'
DefaultInputWithDropDown.args = {
    placeholder: '',
    onChangeDropdown: (e) => {
        console.log(e)
    },
    disabled: false,
    withDropdown: true,
    withEstimatePrice: true,
    estimatePrice: {
        price: '20.00',
        currency: 'USD',
    },
    defaultValue: '',
    dropDownlist: [
        {
            id: '1',
            name: 'Wrapped Ether',
            symbol: 'WETH',
            contract_address: '0x0000000000000000000000000000000000000001',
            currency_image: 'https://placehold.co/30x30/png',
        },
        {
            id: '2',
            name: 'USD Coin',
            symbol: 'USDC',
            contract_address: '0x0000000000000000000000000000000000000002',
            currency_image: 'https://placehold.co/30x30/png',
        },
    ],
}

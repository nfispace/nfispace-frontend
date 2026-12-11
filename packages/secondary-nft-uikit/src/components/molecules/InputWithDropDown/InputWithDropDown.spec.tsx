import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import InputWithDropDown from './InputWithDropDown' // Replace with your component's path

describe('molecules/InputWithDropDown', () => {
    it('renders input with placeholder and default value', () => {
        const props = {
            placeholder: 'Placeholder',
            defaultValue: '100',
            dataTestID: {
                input: 'test-input',
                optionDropDown: '',
                dropdownItem: '',
            },
        }
        render(<InputWithDropDown {...props} />)
        const input = screen.getByTestId('test-input')
        expect(input).toHaveValue('100')
        expect(input).toHaveAttribute('placeholder', 'Placeholder')
    })

    it('matches snapshot for each type', () => {
        const textInputProps = {
            type: 'text',
            placeholder: 'Placeholder',
            defaultValue: '100',
        }
        const { container: textInputContainer } = render(<InputWithDropDown {...textInputProps} />)

        const searchInputProps = {
            type: 'search',
            placeholder: 'Search',
            withDropdown: true,
        }
        const { container: searchInputContainer } = render(<InputWithDropDown {...searchInputProps} />)

        expect(textInputContainer).toMatchSnapshot('text')
        expect(searchInputContainer).toMatchSnapshot('search')
    })
})

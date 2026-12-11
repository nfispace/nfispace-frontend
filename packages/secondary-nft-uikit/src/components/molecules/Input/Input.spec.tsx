import { render, screen } from '@testing-library/react'
import { describe, expect, it, vitest } from 'vitest'

import Input from './Input'

describe('molecules/Input', () => {
    const onChange = vitest.fn()
    const onChangeValue = vitest.fn()

    it('renders input with label, placeholder, and default value', () => {
        const props = {
            type: 'text',
            label: 'Label',
            placeholder: 'Placeholder',
            defaultValue: 'Default Value',
        }
        render(<Input {...props} onChange={onChange} onChangeValue={onChangeValue} />)
        expect(screen.getByRole('textbox')).toHaveValue('Default Value')
        expect(screen.getByText('Label')).toBeInTheDocument()
        expect(screen.getByPlaceholderText('Placeholder')).toBeInTheDocument()
    })

    it('disables input when disabled is true', () => {
        const props = {
            type: 'text',
            placeholder: 'Placeholder',
            disabled: true,
            dataTestID: {
                input: 'test-input',
                closeButton: '',
                hint: '',
            },
        }
        render(<Input {...props} onChange={onChange} onChangeValue={onChangeValue} />)
        const input = screen.getByTestId('test-input')
        expect(input).toBeDisabled()
    })

    it('matches snapshot for each type', () => {
        const textInputProps = {
            type: 'text',
            label: 'Label',
            placeholder: 'Placeholder',
            defaultValue: 'Default Value',
        }
        const { container: textInputContainer } = render(
            <Input {...textInputProps} onChange={onChange} onChangeValue={onChangeValue} />,
        )

        const searchInputProps = {
            type: 'search',
            placeholder: 'Search',
        }
        const { container: searchInputContainer } = render(
            <Input {...searchInputProps} onChange={onChange} onChangeValue={onChangeValue} />,
        )

        expect(textInputContainer).toMatchSnapshot('text')
        expect(searchInputContainer).toMatchSnapshot('search')
    })
})

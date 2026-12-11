/* eslint-disable import/no-named-as-default */
import { fireEvent, render, screen } from '@testing-library/react'
import { vi } from 'vitest'

import Checkbox from './Checkbox'

describe('Checkbox Component', () => {
    it('should render checkbox with default unchecked state', () => {
        render(
            <Checkbox checked={false} type='checkbox'>
                Click Me
            </Checkbox>,
        )

        const checkbox = screen.getByRole('checkbox')
        expect(checkbox).toBeInTheDocument()
        expect(checkbox).not.toBeChecked() // Assert the checkbox is unchecked
    })

    it('should render checked checkbox', () => {
        render(
            <Checkbox checked={true} type='checkbox'>
                Click Me
            </Checkbox>,
        )

        const checkbox = screen.getByRole('checkbox')
        expect(checkbox).toBeChecked() // Assert the checkbox is checked
    })

    it('should apply correct classes when checked and disabled', () => {
        render(
            <Checkbox checked={true} disabled={true} type='checkbox'>
                Click Me
            </Checkbox>,
        )

        const checkbox = screen.getByRole('checkbox')
        expect(checkbox).toHaveClass('border-colors-border-disabled') // Check for disabled class
    })

    it('should apply correct color when checked and not disabled', () => {
        render(
            <Checkbox checked={true} disabled={false} type='checkbox'>
                Click Me
            </Checkbox>,
        )

        const checkbox = screen.getByRole('checkbox')
        expect(checkbox).toHaveStyle('color: var(--colors-foreground-secondary)') // Assert color applied correctly
    })

    it('should trigger onChange callback when clicked', async () => {
        const onChange = vi.fn()

        render(
            <Checkbox checked={false} onChange={onChange} type='checkbox'>
                Click Me
            </Checkbox>,
        )

        const checkbox = screen.getByRole('checkbox')
        await fireEvent.click(checkbox) // Simulate clicking the checkbox
        expect(onChange).toHaveBeenCalled() // Ensure the onChange handler was triggered
    })

    it('should render with custom data-testid', () => {
        render(
            <Checkbox dataTestID={{ checkbox: 'custom-checkbox' }} type='checkbox'>
                Click Me
            </Checkbox>,
        )

        const checkbox = screen.getByTestId('custom-checkbox')
        expect(checkbox).toBeInTheDocument() // Ensure the checkbox is rendered with the custom data-testid
    })

    it('should render radio button with correct class', () => {
        render(
            <Checkbox checked={true} type='radio'>
                Radio Button
            </Checkbox>,
        )

        const radio = screen.getByRole('radio')
        expect(radio).toBeInTheDocument()
        expect(radio).toHaveClass('rounded-full') // Assert that the radio button has correct rounded class
    })

    it('should render minus type correctly', () => {
        render(
            <Checkbox checked={true} type='minus'>
                Minus
            </Checkbox>,
        )

        const checkbox = screen.getByRole('checkbox')
        expect(checkbox).toBeInTheDocument()
        // You can check for specific styling or elements related to the minus type
        // For example, checking if the MinusIcon is rendered
        const minusIcon = screen.getByTestId('minus-icon') // Assuming you have added a data-testid to the icon
        expect(minusIcon).toBeInTheDocument()
    })

    it('should apply size class when provided', () => {
        render(
            <Checkbox checked={true} size='h-8 w-8' type='radio'>
                Radio Button
            </Checkbox>,
        )

        const radio = screen.getByRole('radio')
        expect(radio).toHaveClass('h-8 w-8') // Ensure the size class is applied correctly
    })

    it('should be disabled when disabled prop is true', () => {
        render(
            <Checkbox disabled={true} type='checkbox'>
                Click Me
            </Checkbox>,
        )

        const checkbox = screen.getByRole('checkbox')
        expect(checkbox).toBeDisabled() // Assert the checkbox is disabled
    })
})

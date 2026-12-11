/* eslint-disable import/no-named-as-default */
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import Button from './Button'

describe('atom/button', () => {
    it('should render the button with default props', () => {
        render(<Button>Click Me</Button>)

        // Assert the button is rendered
        const button = screen.getByRole('button')
        expect(button).toBeInTheDocument()

        // Check default text inside the button
        const buttonText = screen.getByText('Click Me')
        expect(buttonText).toBeInTheDocument()
    })

    it('should apply the correct type classes', () => {
        render(<Button type='secondary'>Click Me</Button>)

        const button = screen.getByRole('button')
        expect(button).toHaveClass('border-colors-component-buttons-secondary-border') // Check if the class is applied for type "secondary"
    })

    it('should disable the button when disabled prop is true', () => {
        render(<Button disabled>Click Me</Button>)

        const button = screen.getByRole('button')
        expect(button).toBeDisabled() // Assert that button is disabled
    })

    it('should call onClick when clicked', async () => {
        const onClick = vi.fn() // Mock the onClick handler

        render(<Button onClick={onClick}>Click Me</Button>)

        const button = screen.getByRole('button')
        await fireEvent.click(button) // Simulate click event

        expect(onClick).toHaveBeenCalledTimes(1) // Ensure onClick was called
    })

    it('should render with custom styles', () => {
        render(
            <Button customHeight='h-16' customWidth='w-64'>
                Click Me
            </Button>,
        )

        const button = screen.getByRole('button')
        expect(button).toHaveClass('w-64') // Check custom width
        expect(button).toHaveClass('h-16') // Check custom height
    })

    it('should render with aria-label', () => {
        render(<Button ariaLabel='submit-button'>Submit</Button>)

        const button = screen.getByRole('button')
        expect(button).toHaveAttribute('aria-label', 'submit-button')
    })

    it('should render with custom button id', () => {
        render(<Button buttonId='unique-button-id'>Submit</Button>)

        const button = screen.getByRole('button')
        expect(button).toHaveAttribute('id', 'unique-button-id')
    })

    it('should render with custom rounded class', () => {
        render(<Button rounded='rounded-lg'>Click Me</Button>)

        const button = screen.getByRole('button')
        expect(button).toHaveClass('rounded-lg') // Check if rounded class is applied
    })

    it('should render button with custom data-testid', () => {
        render(<Button dataTestID={{ button: 'test-button' }}>Click Me</Button>)

        const button = screen.getByTestId('test-button')
        expect(button).toBeInTheDocument() // Assert that the button is rendered with the custom data-testid
    })

    it('should render children inside the button', () => {
        render(<Button>Icon</Button>)

        const button = screen.getByRole('button')
        const children = screen.getByText('Icon')
        expect(children).toBeInTheDocument()
        expect(button).toContainElement(children) // Ensure the button contains the children
    })
})

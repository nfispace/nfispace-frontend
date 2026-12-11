import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vitest } from 'vitest'

import OptionButton from './OptionButton'

describe('atoms/OptionButton', () => {
    const onClick = vitest.fn()

    it('renders CartIcon when type is "cart"', () => {
        render(<OptionButton onClick={onClick} size='sm' type='cart' />)
        expect(screen.getByRole('button')).toContainElement(screen.getByTestId('cart-icon'))
    })

    it('renders EllipsisIcon when type is "ellipsis"', () => {
        render(<OptionButton onClick={onClick} size='sm' type='ellipsis' />)
        expect(screen.getByRole('button')).toContainElement(screen.getByTestId('ellipsis-icon'))
    })

    it('applies correct styles for size "sm"', () => {
        render(<OptionButton onClick={onClick} size='sm' type='cart' />)
        const button = screen.getByRole('button')
        expect(button).toHaveClass('h-11 w-12 rounded-br-radius-md')
    })

    it('applies correct styles for size "lg"', () => {
        render(<OptionButton onClick={onClick} size='lg' type='cart' />)
        const button = screen.getByRole('button')
        expect(button).toHaveClass('h-full w-[70px] rounded-r-radius-4xl')
    })

    it('calls onClick when clicked', async () => {
        render(<OptionButton onClick={onClick} size='sm' type='cart' />)
        const button = screen.getByRole('button')
        await fireEvent.click(button)
        expect(onClick).toHaveBeenCalled()
    })

    it('matches snapshot for cart type with size sm', () => {
        const { container } = render(<OptionButton onClick={onClick} size='sm' type='cart' />)
        expect(container).toMatchSnapshot()
    })

    it('matches snapshot for ellipsis type with size lg', () => {
        const { container } = render(<OptionButton onClick={onClick} size='lg' type='ellipsis' />)
        expect(container).toMatchSnapshot()
    })
})

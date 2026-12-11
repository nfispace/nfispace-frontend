import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { CartRemoveIcon } from './CartRemoveIcon'
describe('Icons/CartRemoveIcon', () => {
    it('should Icon default width = 40', () => {
        render(<CartRemoveIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '40')
        expect(icon()).toHaveAttribute('height', '40')
    })

    it('should Icon width & height = 48', () => {
        render(<CartRemoveIcon size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
        expect(icon()).toHaveAttribute('height', '48')
    })

    it('should Icon  width & height = 60', () => {
        render(<CartRemoveIcon size={60} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '60')
        expect(icon()).toHaveAttribute('height', '60')
    })
})

const icon = () => screen.getByTestId('cart-icon')

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { CartActiveIcon } from './CartActiveIcon'

describe('Icons/CartActiveIcon', () => {
    it('should Icon default width = 40', () => {
        render(<CartActiveIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '40')
        expect(icon()).toHaveAttribute('height', '40')
    })

    it('should Icon width & height = 48', () => {
        render(<CartActiveIcon size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
        expect(icon()).toHaveAttribute('height', '48')
    })

    it('should Icon  width & height = 60', () => {
        render(<CartActiveIcon size={60} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '60')
        expect(icon()).toHaveAttribute('height', '60')
    })
})

const icon = () => screen.getByTestId('cart-active-icon')

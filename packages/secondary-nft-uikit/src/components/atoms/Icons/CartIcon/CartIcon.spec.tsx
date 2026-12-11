import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { CartIcon } from './CartIcon'

const icon = () => screen.getByTestId('cart-icon')

describe('Icons/CartIcon', () => {
    it('renders at the default 18 x 24', () => {
        render(<CartIcon />)
        expect(icon()).toHaveAttribute('width', '18')
        expect(icon()).toHaveAttribute('height', '24')
    })

    it('takes width and height separately', () => {
        render(<CartIcon height={32} width={40} />)
        expect(icon()).toHaveAttribute('width', '40')
        expect(icon()).toHaveAttribute('height', '32')
    })
})

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Logo } from './Logo'

const icon = () => screen.getByTestId('nfispace-icon')

describe('Icons/Logo', () => {
    it('renders at the default width of 100, keeping the 100:36 ratio', () => {
        render(<Logo className='' />)
        expect(icon()).toHaveAttribute('width', '100')
        expect(icon()).toHaveAttribute('height', '36')
    })

    it('scales height with size', () => {
        render(<Logo className='' size={200} />)
        expect(icon()).toHaveAttribute('width', '200')
        expect(icon()).toHaveAttribute('height', '72')
    })
})

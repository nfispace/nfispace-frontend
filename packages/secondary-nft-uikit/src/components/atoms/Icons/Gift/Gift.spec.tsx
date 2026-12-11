import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Gift } from './Gift'

describe('Icons/Gift', () => {
    it('should Icon default width = 16', () => {
        render(<Gift />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '16')
        expect(icon()).toHaveAttribute('height', '16')
    })

    it('should Icon width & height = 48', () => {
        render(<Gift size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
        expect(icon()).toHaveAttribute('height', '48')
    })

    it('should Icon  width & height = 60', () => {
        render(<Gift size={60} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '60')
        expect(icon()).toHaveAttribute('height', '60')
    })
})

const icon = () => screen.getByTestId('gift-icon')

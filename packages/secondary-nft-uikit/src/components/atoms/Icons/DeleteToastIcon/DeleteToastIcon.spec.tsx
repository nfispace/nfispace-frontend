import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { DeleteToastIcon } from './DeleteToastIcon'
describe('Icons/DeleteToastIcon', () => {
    it('should Icon default width = 24', () => {
        render(<DeleteToastIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '24')
        expect(icon()).toHaveAttribute('height', '24')
    })

    it('should Icon width & height = 48', () => {
        render(<DeleteToastIcon size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
        expect(icon()).toHaveAttribute('height', '48')
    })

    it('should Icon  width & height = 60', () => {
        render(<DeleteToastIcon size={60} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '60')
        expect(icon()).toHaveAttribute('height', '60')
    })
})

const icon = () => screen.getByTestId('delete-toast-icon')

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ErrorIcon } from './ErrorIcon'

describe('Icons/ErrorIcon', () => {
    it('should Icon default width = 20', () => {
        render(<ErrorIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '20')
        expect(icon()).toHaveAttribute('height', '20')
    })

    it('should Icon width & height = 48', () => {
        render(<ErrorIcon size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
        expect(icon()).toHaveAttribute('height', '48')
    })

    it('should Icon  width & height = 60', () => {
        render(<ErrorIcon size={60} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '60')
        expect(icon()).toHaveAttribute('height', '60')
    })
})

const icon = () => screen.getByTestId('error-icon')

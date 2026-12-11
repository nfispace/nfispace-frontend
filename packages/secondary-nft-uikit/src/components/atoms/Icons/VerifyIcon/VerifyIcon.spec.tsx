import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { VerifyIcon } from './VerifyIcon'

describe('Icons/VerifyIcon', () => {
    it('should Icon default width = 16', () => {
        render(<VerifyIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '16')
        expect(icon()).toHaveAttribute('height', '16')
    })

    it('should Icon width & height = 48', () => {
        render(<VerifyIcon size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
        expect(icon()).toHaveAttribute('height', '48')
    })

    it('should Icon  width & height = 60', () => {
        render(<VerifyIcon size={60} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '60')
        expect(icon()).toHaveAttribute('height', '60')
    })
})

const icon = () => screen.getByTestId('verify-icon')

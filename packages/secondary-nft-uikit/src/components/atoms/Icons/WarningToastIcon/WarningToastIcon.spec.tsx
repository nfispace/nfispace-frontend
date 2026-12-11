import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { WarningToastIcon } from './WarningToastIcon'

describe('Icons/WarningToastIcon', () => {
    it('should Icon default width = 24', () => {
        render(<WarningToastIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '24')
        expect(icon()).toHaveAttribute('height', '24')
    })

    it('should Icon width & height = 48', () => {
        render(<WarningToastIcon size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
        expect(icon()).toHaveAttribute('height', '48')
    })

    it('should Icon  width & height = 60', () => {
        render(<WarningToastIcon size={60} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '60')
        expect(icon()).toHaveAttribute('height', '60')
    })
})

const icon = () => screen.getByTestId('warning-toast-icon')

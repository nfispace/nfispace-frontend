import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { MinusIcon } from './MinusIcon'

describe('Icons/MinusIcon', () => {
    it('should Icon default width = 14', () => {
        render(<MinusIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '14')
        expect(icon()).toHaveAttribute('height', '14')
    })

    it('should Icon width & height = 48', () => {
        render(<MinusIcon size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
        expect(icon()).toHaveAttribute('height', '48')
    })

    it('should Icon  width & height = 60', () => {
        render(<MinusIcon size={60} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '60')
        expect(icon()).toHaveAttribute('height', '60')
    })
})

const icon = () => screen.getByTestId('minus-icon')

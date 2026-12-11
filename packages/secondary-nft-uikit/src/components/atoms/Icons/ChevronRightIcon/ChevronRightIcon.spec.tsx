import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ChevronRightIcon } from './ChevronRightIcon'

describe('Icons/ChevronRightIcon', () => {
    it('should Icon default width & height = 32', () => {
        render(<ChevronRightIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '32')
        expect(icon()).toHaveAttribute('height', '32')
    })

    it('should Icon width & height = 24', () => {
        render(<ChevronRightIcon size={24} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '24')
        expect(icon()).toHaveAttribute('height', '24')
    })

    it('should Icon  width & height = 48', () => {
        render(<ChevronRightIcon size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
        expect(icon()).toHaveAttribute('height', '48')
    })
})

const icon = () => screen.getByTestId('right-chevron-icon')

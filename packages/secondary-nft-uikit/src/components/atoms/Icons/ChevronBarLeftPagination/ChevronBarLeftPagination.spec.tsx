import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ChevronBarLeftPagination } from './ChevronBarLeftPagination'

describe('Icons/ChevronBarLeftPagination', () => {
    it('should Icon default width & height = 16', () => {
        render(<ChevronBarLeftPagination />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '16')
        expect(icon()).toHaveAttribute('height', '16')
    })

    it('should Icon width = 16', () => {
        render(<ChevronBarLeftPagination />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '16')
    })

    it('should Icon  width & height = 48', () => {
        render(<ChevronBarLeftPagination size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
    })
})

const icon = () => screen.getByTestId('chevron-bar-left-pagination-icon')

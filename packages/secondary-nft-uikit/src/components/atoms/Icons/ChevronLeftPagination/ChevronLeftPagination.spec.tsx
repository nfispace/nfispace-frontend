import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ChevronLeftPagination } from './ChevronLeftPagination'

describe('Icons/ChevronLeftPagination', () => {
    it('should Icon default width & height = 16', () => {
        render(<ChevronLeftPagination />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '16')
        expect(icon()).toHaveAttribute('height', '16')
    })

    it('should Icon width = 16', () => {
        render(<ChevronLeftPagination />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '16')
    })

    it('should Icon  width & height = 48', () => {
        render(<ChevronLeftPagination size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
    })

    it('should Icon height = 36', () => {
        render(<ChevronLeftPagination size={36} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('height', '36')
    })

    it('should Icon height = 72', () => {
        render(<ChevronLeftPagination size={72} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('height', '72')
    })
})

const icon = () => screen.getByTestId('left-pagination-chevron-icon')

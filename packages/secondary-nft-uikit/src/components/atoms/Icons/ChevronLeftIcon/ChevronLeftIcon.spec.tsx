import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ChevronLeftIcon } from './ChevronLeftIcon'

describe('Icons/ChevronLeftIcon', () => {
    it('should Icon default width & height = 24', () => {
        render(<ChevronLeftIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '24')
        expect(icon()).toHaveAttribute('height', '24')
    })

    it('should Icon width & height = 24', () => {
        render(<ChevronLeftIcon size={24} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '24')
        expect(icon()).toHaveAttribute('height', '24')
    })

    it('should Icon  width & height = 48', () => {
        render(<ChevronLeftIcon size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
        expect(icon()).toHaveAttribute('height', '48')
    })
})

const icon = () => screen.getByTestId('left-chevron-icon')

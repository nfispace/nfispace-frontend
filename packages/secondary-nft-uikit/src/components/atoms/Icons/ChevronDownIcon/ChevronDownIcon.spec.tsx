import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ChevronDownIcon } from './ChevronDownIcon'

describe('Icons/ChevronDownIcon', () => {
    it('should Icon default width & height = 24', () => {
        render(<ChevronDownIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '24')
        expect(icon()).toHaveAttribute('height', '24')
    })

    it('should Icon width & height = 24', () => {
        render(<ChevronDownIcon size={24} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '24')
        expect(icon()).toHaveAttribute('height', '24')
    })

    it('should Icon  width & height = 48', () => {
        render(<ChevronDownIcon size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
        expect(icon()).toHaveAttribute('height', '48')
    })
})

const icon = () => screen.getByTestId('chevron-down-icon')

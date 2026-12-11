import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ChevronUpIcon } from './ChevronUpIcon'

describe('Icons/ChevronUpIcon', () => {
    it('should Icon default width & height = 24', () => {
        render(<ChevronUpIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '24')
        expect(icon()).toHaveAttribute('height', `${(24 * 12) / 8}`)
    })

    it('should Icon width & height = 24', () => {
        render(<ChevronUpIcon size={24} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '24')
        expect(icon()).toHaveAttribute('height', `${(24 * 12) / 8}`)
    })

    it('should Icon  width & height = 48', () => {
        render(<ChevronUpIcon size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
        expect(icon()).toHaveAttribute('height', `${(48 * 12) / 8}`)
    })
})

const icon = () => screen.getByTestId('chevron-up-icon')

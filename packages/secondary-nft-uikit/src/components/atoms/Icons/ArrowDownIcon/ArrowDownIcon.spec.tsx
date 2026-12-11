import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ArrowDownIcon } from './ArrowDownIcon'

describe('Icons/ArrowDownIcon', () => {
    it('should Icon default width & height = 24', () => {
        render(<ArrowDownIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '24')
        expect(icon()).toHaveAttribute('height', '24')
    })

    it('should Icon width & height = 24', () => {
        render(<ArrowDownIcon size={24} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '24')
        expect(icon()).toHaveAttribute('height', '24')
    })

    it('should Icon  width & height = 48', () => {
        render(<ArrowDownIcon size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
    })
})

const icon = () => screen.getByTestId('arrow-down-icon')

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ArrowLeftIcon } from './ArrowLeftIcon'

describe('Icons/ArrowLeftIcon', () => {
    it('should Icon appears', () => {
        render(<ArrowLeftIcon />)
        expect(icon()).toBeInTheDocument()
    })

    it('should Icon width = 24', () => {
        render(<ArrowLeftIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '24')
    })

    it('should Icon width = 48', () => {
        render(<ArrowLeftIcon size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
    })
})

const icon = () => screen.getByTestId('arrow-left-icon')

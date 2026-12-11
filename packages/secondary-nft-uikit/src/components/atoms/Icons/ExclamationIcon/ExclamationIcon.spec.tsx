import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ExclamationIcon } from './ExclamationIcon'

describe('Icons/ExclamationIcon', () => {
    it('should Icon default width = 60', () => {
        render(<ExclamationIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '60')
        expect(icon()).toHaveAttribute('height', '60')
    })

    it('should Icon width & height = 48', () => {
        render(<ExclamationIcon size={48} />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '48')
        expect(icon()).toHaveAttribute('height', '48')
    })
})

const icon = () => screen.getByTestId('exclamation-icon')

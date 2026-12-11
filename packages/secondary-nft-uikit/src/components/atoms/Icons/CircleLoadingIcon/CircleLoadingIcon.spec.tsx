import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { CircleLoadingIcon } from './CircleLoadingIcon'
describe('Icons/CircleLoadingIcon', () => {
    it('should Icon default width = 48', () => {
        render(<CircleLoadingIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveClass('w-12')
        expect(icon()).toHaveClass('h-12')
    })
})

const icon = () => screen.getByTestId('circle-loading-icon')

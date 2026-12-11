import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { OKXIcon } from './OKXIcon'

const icon = () => screen.getByTestId('okx-icon')

describe('Icons/OKXIcon', () => {
    it('renders at the default size of 24', () => {
        render(<OKXIcon />)
        expect(icon()).toHaveAttribute('width', '24')
        expect(icon()).toHaveAttribute('height', '24')
    })

    it.each([24, 48])('renders at size %i', (size) => {
        render(<OKXIcon size={size} />)
        expect(icon()).toHaveAttribute('width', String(size))
        expect(icon()).toHaveAttribute('height', String(size))
    })
})

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { TrashCanCartIcon } from './TrashCanCartIcon'

const icon = () => screen.getByTestId('trash-can-icon')

describe('Icons/TrashCanCartIcon', () => {
    it('renders at the default size of 16', () => {
        render(<TrashCanCartIcon />)
        expect(icon()).toHaveAttribute('width', '16')
        expect(icon()).toHaveAttribute('height', '16')
    })

    it.each([24, 48])('renders at size %i', (size) => {
        render(<TrashCanCartIcon size={size} />)
        expect(icon()).toHaveAttribute('width', String(size))
        expect(icon()).toHaveAttribute('height', String(size))
    })
})

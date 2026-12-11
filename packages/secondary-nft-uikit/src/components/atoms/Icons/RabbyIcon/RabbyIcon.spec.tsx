import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { RabbyIcon } from './RabbyIcon'

const icon = () => screen.getByAltText('rabby-wallet-icon')

describe('Icons/RabbyIcon', () => {
    it('renders at the default size of 24', () => {
        render(<RabbyIcon />)
        expect(icon()).toHaveAttribute('width', '24')
        expect(icon()).toHaveAttribute('height', '24')
    })

    it.each([24, 48])('renders at size %i', (size) => {
        render(<RabbyIcon size={size} />)
        expect(icon()).toHaveAttribute('width', String(size))
        expect(icon()).toHaveAttribute('height', String(size))
    })
})

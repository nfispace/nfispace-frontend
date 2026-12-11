import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { SortToggleIcon } from './SortToggleIcon'

describe('Icons/SortToggleIcon', () => {
    it('should Icon default width = 24', () => {
        render(<SortToggleIcon />)
        expect(icon()).toBeInTheDocument()
        expect(icon()).toHaveAttribute('width', '24')
        expect(icon()).toHaveAttribute('height', '24')
    })

    it('should Icon stroke = #C4C4C4', () => {
        render(<SortToggleIcon disabled size={24} />)
        expect(icon()).toBeInTheDocument()
        expect(line1()).toHaveAttribute('stroke', '#C4C4C4')
        expect(line2()).toHaveAttribute('stroke', '#C4C4C4')
    })

    it('should Icon stroke = #fff', () => {
        render(<SortToggleIcon color='#fff' size={24} toggle />)
        expect(icon()).toBeInTheDocument()
        expect(line1()).toHaveAttribute('stroke', '#C4C4C4')
        expect(line2()).toHaveAttribute('stroke', '#fff')
    })

    it('should Icon stroke = #000', () => {
        render(<SortToggleIcon size={24} toggleColor='#C4C4C4' />)
        expect(icon()).toBeInTheDocument()
        expect(line1()).toHaveAttribute('stroke', '#000')
        expect(line2()).toHaveAttribute('stroke', '#C4C4C4')
    })
})

const icon = () => screen.getByTestId('sort-toggle-icon')
const line1 = () => screen.getByTestId('line-1')
const line2 = () => screen.getByTestId('line-2')

import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import ImageSkeleton from './ImageSkeleton'
describe('atoms/ImageSkeleton', () => {
    it('renders a skeleton image', () => {
        render(<ImageSkeleton />)
        expect(screen.getByRole('status')).toBeInTheDocument()
    })

    it('applies custom container class', () => {
        const containerClassName = 'custom-class'
        render(<ImageSkeleton containerClassName={containerClassName} />)
        const container = screen.getByTestId('container')
        expect(container).toHaveClass(containerClassName)
    })

    it('matches snapshot', () => {
        const { container } = render(<ImageSkeleton />)
        expect(container).toMatchSnapshot()
    })
})

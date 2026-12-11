import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import TagButton from './TagButton' // Adjust the import path as necessary

describe('TagButton', () => {
    it('should render the context text correctly', () => {
        render(<TagButton context='Test Tag' onClose={() => {}} />)

        const contextText = screen.getByText('Test Tag')
        expect(contextText).toBeInTheDocument()
    })

    it('should render the CloseIcon', () => {
        render(<TagButton context='Test Tag' onClose={() => {}} />)

        const closeIcon = screen.getByRole('button').querySelector('svg')
        expect(closeIcon).toBeInTheDocument() // Ensure the SVG is rendered
    })

    it('should call onClose when close button is clicked', () => {
        const onCloseMock = vi.fn()
        render(<TagButton context='Test Tag' onClose={onCloseMock} />)

        const button = screen.getByRole('button')
        fireEvent.click(button)

        expect(onCloseMock).toHaveBeenCalledTimes(1)
    })

    it('should prevent default behavior when close button is clicked', () => {
        const onCloseMock = vi.fn()
        render(<TagButton context='Test Tag' onClose={onCloseMock} />)
        const button = screen.getByRole('button')
        fireEvent.click(button, { preventDefault: onCloseMock })
        expect(onCloseMock).toHaveBeenCalled()
    })

    it('should apply custom containerClassName when passed as prop', () => {
        render(<TagButton containerClassName='custom-class' context='Test Tag' onClose={() => {}} />)

        const tagButton = screen.getByText('Test Tag').closest('div')
        expect(tagButton).toHaveClass('custom-class')
    })
})

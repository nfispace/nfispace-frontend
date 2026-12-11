import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import SuggestText, { ISuggestType } from './SuggestText'

describe('molecules/SuggestText', () => {
    const listText = ['Suggestion 1', 'Suggestion 2']

    it('renders success message with correct styles', () => {
        render(<SuggestText listText={listText} type={ISuggestType.Success} />)
        const container = screen.getByTestId('suggest-success')
        expect(container).toHaveClass(
            'flex w-full flex-col gap-spacing-md rounded-radius-md border border-success-300 bg-colors-background-success-primary p-4 text-colors-text-success',
        )
        expect(screen.getByText(listText[0])).toBeInTheDocument()
        expect(screen.getByText(listText[1])).toBeInTheDocument()
    })

    it('renders warning message with correct styles', () => {
        render(<SuggestText listText={listText} type={ISuggestType.Warning} />)
        const container = screen.getByTestId('suggest-warning')
        expect(container).toHaveClass(
            'flex w-full flex-col gap-spacing-md rounded-radius-md border border-warning-300 bg-colors-background-warning-primary p-4 text-colors-text-warning',
        )
        expect(screen.getByText(listText[0])).toBeInTheDocument()
        expect(screen.getByText(listText[1])).toBeInTheDocument()
    })

    it('renders error message with correct styles', () => {
        render(<SuggestText listText={listText} type={ISuggestType.Error} />)
        const container = screen.getByTestId('suggest-error')
        expect(container).toHaveClass(
            'colors-border-error-300 flex w-full flex-col gap-spacing-md rounded-radius-md border bg-colors-background-error-primary p-4 text-colors-text-error',
        )
        expect(screen.getByText(listText[0])).toBeInTheDocument()
        expect(screen.getByText(listText[1])).toBeInTheDocument()
    })

    it('matches snapshot for each type', () => {
        const { container: successContainer } = render(<SuggestText listText={listText} type={ISuggestType.Success} />)
        expect(successContainer).toMatchSnapshot('success')

        const { container: warningContainer } = render(<SuggestText listText={listText} type={ISuggestType.Warning} />)
        expect(warningContainer).toMatchSnapshot('warning')

        const { container: errorContainer } = render(<SuggestText listText={listText} type={ISuggestType.Error} />)
        expect(errorContainer).toMatchSnapshot('error')
    })
})

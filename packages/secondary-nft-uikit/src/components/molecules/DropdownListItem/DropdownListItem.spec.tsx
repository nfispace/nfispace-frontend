import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vitest } from 'vitest'

import DropdownListItem, { IDropdownListItemProps } from './DropdownListItem'

describe('atoms/DropdownListItem', () => {
    const props: IDropdownListItemProps = {
        width: 'w-64',
        height: 'h-12',
        icon: <svg data-testid='icon' />,
        wordings: { label: 'List Item' },
        disabled: false,
        onClick: vitest.fn(),
        listCss: 'bg-red-100',
        dataTestID: { button: 'dropdown-list-item-button' },
    }

    it('renders label and icon correctly', () => {
        render(<DropdownListItem {...props} />)
        expect(screen.getByText(props.wordings.label)).toBeInTheDocument()
        expect(screen.getByTestId('dropdown-list-item-icon')).toBeInTheDocument()
    })

    it('applies correct width and height', () => {
        render(<DropdownListItem {...props} />)
        const button = screen.getByRole('button')
        expect(button).toHaveClass(props.width as string)
        expect(button).toHaveClass(props.height as string)
    })

    it('calls onClick when clicked', async () => {
        render(<DropdownListItem {...props} />)
        const button = screen.getByRole('button')
        await fireEvent.click(button)
        expect(props.onClick).toHaveBeenCalled()
    })

    it('is disabled when disabled is true', () => {
        render(<DropdownListItem {...props} disabled={true} />)
        const button = screen.getByRole('button')
        expect(button).toBeDisabled()
    })

    it('matches snapshot', () => {
        const { container } = render(<DropdownListItem {...props} />)
        expect(container).toMatchSnapshot()
    })
})

import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi, vitest } from 'vitest'

import Dropdown, { IDropdownProps } from './Dropdown'

describe('molecules/Dropdown', () => {
    const props: IDropdownProps = {
        defaultValue: { key: 'option1', name: 'Option 1' },
        arrowType: 'arrow',
        arrowSize: 20,
        arrowColor: 'red',
        colorType: 'primary',
        options: [
            { key: 'option1', name: 'Option 1' },
            { key: 'option2', name: 'Option 2' },
        ],
        drawerTitle: 'Drawer Title',
        label: 'Dropdown Label',
        widthClass: 'w-64',
        heightClass: 'h-10',
        iconColor: 'blue',
        withDrawer: false,
        onChange: vitest.fn(),
        widthFull: false,
        valueTextClassName: 'text-lg',
        optionTextClassName: 'text-base',
        dataTestID: {
            optionDropdown: 'option-dropdown',
            arrowDropdown: 'arrow-dropdown',
            itemDropdown: 'item-dropdown',
        },
        optionContainerClassName: 'bg-gray-100',
        optionSubContainerClassName: 'p-4',
        optionValueContainerClassName: 'rounded-md',
    }

    it('renders default value and label correctly', () => {
        render(<Dropdown {...props} />)
        expect(screen.getByText(props.label as string)).toBeInTheDocument()
    })

    it('renders dropdown options when clicked', async () => {
        render(<Dropdown {...props} />)
        const dropdownButton = screen.getByTestId(props.dataTestID?.optionDropdown as string)
        await fireEvent.click(dropdownButton)
        expect(screen.getByText('Option 2')).toBeVisible()
    })

    it('calls onChange when an option is clicked', async () => {
        render(<Dropdown {...props} />)
        const dropdownButton = screen.getByTestId(props.dataTestID?.optionDropdown as string)
        await fireEvent.click(dropdownButton)
        const option2 = screen.getByText('Option 2')
        await fireEvent.click(option2)
        expect(props.onChange).toHaveBeenCalledWith(props.options[1])
    })

    it('applies correct styles and attributes', () => {
        render(<Dropdown {...props} />)
        const dropdownButton = screen.getByTestId(props.dataTestID?.optionDropdown as string)
        expect(dropdownButton).toHaveClass(props.widthClass as string)
        expect(dropdownButton).toHaveClass(props.heightClass as string)
    })

    it('matches snapshot', async () => {
        const { container } = render(<Dropdown {...props} />)
        await vi.dynamicImportSettled()
        expect(container).toMatchSnapshot()
    })
})

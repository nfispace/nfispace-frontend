import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import ContainerCollapse, { IContainerCollapsesProps } from './ContainerCollapse'

describe('molecules/ContainerCollapse', () => {
    const props: IContainerCollapsesProps = {
        wordings: { title: 'Collapse Title', empty: 'No Data' },
        iconTitle: <svg data-testid='icon-title' />,
        isEmpty: false,
        isShow: true,
        children: <div>Collapse Content</div>,
        isBorder: true,
        chevronSize: 20,
        chevronColor: 'blue',
        containerClassName: 'bg-gray-100',
    }

    it('renders title, icon, and content correctly', () => {
        render(<ContainerCollapse {...props} />)
        expect(screen.getByText(props.wordings.title)).toBeInTheDocument()
        expect(screen.getByTestId('icon-title')).toBeInTheDocument()
        expect(screen.getByText('Collapse Content')).toBeVisible()
    })

    it('toggles content visibility on click', async () => {
        render(<ContainerCollapse {...props} />)
        const container = screen.getByTestId('container')
        await fireEvent.click(container)
        expect(screen.queryByText('Collapse Content')).toBeNull()
        await fireEvent.click(container)
        expect(screen.getByText('Collapse Content')).toBeVisible()
    })

    it('shows NoDataIcon and message when isEmpty is true', () => {
        render(<ContainerCollapse {...props} isEmpty={true} />)
        expect(screen.getByTestId('no-data-icon')).toBeInTheDocument()
        expect(screen.getByText(props.wordings.empty)).toBeInTheDocument()
    })

    it('render title style correctly', () => {
        render(<ContainerCollapse {...props} />)
        const title = screen.getByText(props.wordings.title)
        expect(title).toHaveClass('typo-body2-semi w-full text-colors-text-primary')
    })

    it('matches snapshot', () => {
        const { container } = render(<ContainerCollapse {...props} />)
        expect(container).toMatchSnapshot()
    })
})

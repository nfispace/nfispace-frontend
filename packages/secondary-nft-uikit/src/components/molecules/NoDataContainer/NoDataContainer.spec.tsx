import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import NoDataContainer, { INoDataContainerProps } from './NoDataContainer'

describe('molecules/NoDataContainer', () => {
    const props: INoDataContainerProps = {
        wordings: { noData: 'No Data Found' },
        width: 'w-96',
        height: 'h-64',
    }

    it('renders no data message and icon', () => {
        render(<NoDataContainer {...props} />)
        expect(screen.getByText(props.wordings.noData)).toBeInTheDocument()
        expect(screen.getByTestId('no-data-icon')).toBeInTheDocument()
    })

    it('applies correct width and height', () => {
        render(<NoDataContainer {...props} />)
        const container = screen.getByTestId('container')
        expect(container).toHaveClass(props.width as string)
        expect(container).toHaveClass(props.height as string)
    })

    it('renders correct style wording', () => {
        render(<NoDataContainer {...props} />)
        expect(screen.getByText(props.wordings.noData)).toHaveClass('typo-body2-semi text-colors-text-primary')
    })

    it('matches snapshot', () => {
        const { container } = render(<NoDataContainer {...props} />)
        expect(container).toMatchSnapshot()
    })
})

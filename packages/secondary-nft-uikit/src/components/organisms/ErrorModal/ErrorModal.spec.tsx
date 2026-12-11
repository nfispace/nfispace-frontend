import { render } from '@testing-library/react'

import ErrorModal from './ErrorModal'

test('ErrorModal renders correctly', async () => {
    const { container } = render(
        <ErrorModal
            wordings={{
                title: '',
                description: '',
                buttonLabel: '',
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

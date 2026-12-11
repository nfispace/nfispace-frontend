import { render } from '@testing-library/react'
import { vi } from 'vitest'

import { LoadingModal } from './LoadingModal'

test('LoadingModal renders correctly', async () => {
    const { container } = render(
        <LoadingModal
            wordings={{
                title: '',
                description: '',
            }}
        />,
    )
    await vi.dynamicImportSettled()
    expect(container).toMatchSnapshot()
})

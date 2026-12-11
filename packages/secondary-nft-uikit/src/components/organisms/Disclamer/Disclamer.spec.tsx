import { render } from '@testing-library/react'
import { vi } from 'vitest'

import { Disclamer } from './Disclamer'

test('Disclamer renders correctly', async () => {
    const { container } = render(
        <Disclamer
            wordings={{
                close: '',
                disclamer: '',
                detail: '',
            }}
        />,
    )
    await vi.dynamicImportSettled()
    expect(container).toMatchSnapshot()
})

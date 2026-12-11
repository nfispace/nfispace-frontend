import { render } from '@testing-library/react'
import { vi } from 'vitest'

import { Banner } from './Banner'

test('Banner renders correctly', async () => {
    const { container } = render(<Banner items={[]} />)
    await vi.dynamicImportSettled()
    expect(container).toMatchSnapshot()
})

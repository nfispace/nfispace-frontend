import { render } from '@testing-library/react'

import NFTCardSkeleton from './NFTCardSkeleton'

test('NFTCardSkeleton renders correctly', async () => {
    const { container } = render(<NFTCardSkeleton />)
    expect(container).toMatchSnapshot()
})

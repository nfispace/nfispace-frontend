import { render } from '@testing-library/react'

import { ExplorerCollectionSkeletonCard } from './ExplorerCollectionSkeletonCard'

test('ExplorerCollectionSkeletonCard renders correctly', async () => {
    const { container } = render(<ExplorerCollectionSkeletonCard />)
    expect(container).toMatchSnapshot()
})

import { render } from '@testing-library/react'

import NewCollectionSkeletonCard from './NewCollectionSkeletonCard'

test('NewCollectionSkeletonCard renders correctly', async () => {
    const { container } = render(<NewCollectionSkeletonCard />)
    expect(container).toMatchSnapshot()
})

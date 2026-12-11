import { render } from '@testing-library/react'

import { NewCollectionCard } from './NewCollectionCard'

test('NewCollectionCard renders correctly', async () => {
    const { container } = render(
        <NewCollectionCard
            floorCurrency={''}
            floorPrice={''}
            imageSrc={''}
            key={''}
            supply={''}
            wordings={{
                collectionName: '',
                supply: '',
                floorPrice: '',
                unit: '',
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

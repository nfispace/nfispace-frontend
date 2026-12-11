import { render } from '@testing-library/react'

import ExplorerCollectionCard from './ExplorerCollectionCard'

test('ExplorerCollectionCard renders correctly', async () => {
    const { container } = render(
        <ExplorerCollectionCard
            background={''}
            cover={''}
            floorPrice={0}
            key={''}
            link={''}
            name={''}
            volume={0}
            wordings={{
                volume: '',
                floorPrice: '',
                volumeCurrency: '',
                floorPriceCurrency: '',
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

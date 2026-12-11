import { render } from '@testing-library/react'
import { vi } from 'vitest'

import { TrendingTable } from './TrendingTable'

test('TrendingTable renders correctly', async () => {
    const { container } = render(
        <TrendingTable
            data={[]}
            filter={[]}
            header={[
                { key: 'number', label: '#' },
                { key: 'collection', label: 'Collection' },
                { key: 'floorPrice', label: 'Floor price' },
                { key: 'volume', label: 'Volume' },
                { key: 'change', label: 'Change' },
            ]}
            loading={false}
            onChangeFilter={() => {}}
            wordings={{
                title: '',
                buttonLabel: '',
                noData: '',
            }}
        />,
    )
    await vi.dynamicImportSettled()
    expect(container).toMatchSnapshot()
})

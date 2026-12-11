import { render } from '@testing-library/react'
import { vi } from 'vitest'

import { SearchBar } from './SearchBar'

test('SearchBar renders correctly', async () => {
    const { container } = render(
        <SearchBar
            onClickOutside={() => {}}
            onClickSearch={() => {}}
            onCloseDrawer={() => {}}
            onRemoveRecent={() => {}}
            onSearchDesktop={() => {}}
            onSearchMobile={() => {}}
            onSetRecent={() => {}}
            placeHolder={''}
            wordings={{
                searching: '',
                recently: '',
                noRecentlySearch: '',
                searchNotFound: '',
                collections: '',
                nfts: '',
                accounts: '',
            }}
        />,
    )
    await vi.dynamicImportSettled()
    expect(container).toMatchSnapshot()
})

import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import type { IRecentSearch } from '../../molecules/RecentSearch/RecentSearch'
import { SearchBar, ISearchBarProps, SearchState } from './SearchBar'

export default {
    title: 'organisms/SearchBar',
    component: SearchBar,
    argTypes: {},
} as Meta

const sampleImage = 'https://placehold.co/80x80.png'

const mockupRecently: IRecentSearch[] = [
    {
        id: '0x0000000000000000000000000000000000000001',
        index: 0,
        link: '#',
        name: 'Sample collection',
        src: sampleImage,
        type: 'COLLECTION',
        srcType: 'IMAGE',
        isVerify: true,
    },
    {
        id: '0x0000000000000000000000000000000000000002',
        index: 1,
        link: '#',
        name: 'Sample item #1',
        src: sampleImage,
        type: 'NFT',
        srcType: 'IMAGE',
        isVerify: true,
    },
    {
        id: '0x0000000000000000000000000000000000000003',
        index: 2,
        link: '#',
        name: '0x0000...0003',
        type: 'ACCOUNT',
        srcType: 'IDENTICON',
        isVerify: false,
    },
]

const mockupSearchResult: NonNullable<ISearchBarProps['searchResult']> = {
    found: true,
    collections: {
        collection: [
            {
                contract_address: '0x0000000000000000000000000000000000000001',
                image: sampleImage,
                is_official: true,
                name: 'Sample collection',
            },
            {
                contract_address: '0x0000000000000000000000000000000000000004',
                image: sampleImage,
                is_official: false,
                name: 'Another sample collection',
            },
        ],
    },
    nfts: {
        nfts: [
            {
                id: 'nft-1',
                contract_address: '0x0000000000000000000000000000000000000001',
                image: sampleImage,
                name: 'Sample item #1',
                tokenId: '1',
            },
            {
                id: 'nft-2',
                contract_address: '0x0000000000000000000000000000000000000001',
                image: sampleImage,
                name: 'Sample item #2',
                tokenId: '2',
            },
        ],
    },
    accounts: {
        wallets: [{ wallet_address: '0x0000000000000000000000000000000000000003' }],
    },
}

const wordings: ISearchBarProps['wordings'] = {
    searching: 'Searching...',
    recently: 'Recently',
    noRecentlySearch: 'No recent searches',
    searchNotFound: 'Search not found',
    collections: 'COLLECTIONS',
    nfts: 'NFTs',
    accounts: 'Accounts',
}

const createTemplate = (initialHistory: IRecentSearch[]): StoryFn<ISearchBarProps> => {
    const SearchBarTemplate: StoryFn<ISearchBarProps> = (args) => {
        const [isShow, setShow] = useState(false)
        const [isLoading, setLoading] = useState(false)
        const [searchState, setSearchState] = useState<SearchState>()
        const [searchResult, setSearchResult] = useState<ISearchBarProps['searchResult']>({})
        const [historyList, setHistorySearch] = useState<Array<IRecentSearch>>([])

        const handleClickSearch = () => {
            setShow(!isShow)
            setHistorySearch(initialHistory)
            setSearchState(initialHistory.length > 0 ? SearchState.SuccessRecent : SearchState.NoRecentSEARCH)
        }

        const handleRemoveRecent = (index: number) => {
            const recents = historyList.filter((_, i) => i !== index)
            if (recents.length === 0) setSearchState(SearchState.NoRecentSEARCH)
            setHistorySearch(recents)
        }

        const handleSearch = () => {
            setLoading(true)
            setSearchState(SearchState.Searching)
            setTimeout(() => {
                setSearchResult(mockupSearchResult)
                setSearchState(SearchState.SUCCESS)
                setLoading(false)
            }, 2000)
        }

        const handleSetRecent = (data: IRecentSearch) => {
            const recents = [data, ...historyList.filter((d) => d?.id !== data?.id)].slice(0, 3)
            setHistorySearch(recents)
        }

        return (
            <SearchBar
                {...args}
                historyList={historyList}
                isLoading={isLoading}
                onClearSearchDesktop={handleClickSearch}
                onClearSearchMobile={handleClickSearch}
                onClickOutside={() => setShow(false)}
                onClickSearch={handleClickSearch}
                onCloseDrawer={() => setShow(false)}
                onRemoveRecent={handleRemoveRecent}
                onSearchDesktop={(params) => {
                    args.onSearchDesktop?.(params)
                    handleSearch()
                }}
                onSearchMobile={(params) => {
                    args.onSearchMobile?.(params)
                    handleSearch()
                }}
                onSetRecent={handleSetRecent}
                resultType={searchState}
                searchResult={searchResult}
                showSearch={isShow}
            />
        )
    }
    return SearchBarTemplate
}

export const DefaultUserMenu = createTemplate([]).bind({})
DefaultUserMenu.storyName = 'Default'
DefaultUserMenu.args = {
    placeHolder: 'Search collections, items and accounts',
    onSearchDesktop: ({ text }) => {
        console.log(text)
    },
    onSearchMobile: ({ text }) => {
        console.log(text)
    },
    wordings,
}

export const CustomChildrenUserMenu = createTemplate(mockupRecently).bind({})
CustomChildrenUserMenu.storyName = 'Recently Search'
CustomChildrenUserMenu.args = {
    placeHolder: 'Search collections, items and accounts',
    onSearchDesktop: ({ text }) => {
        console.log(text)
    },
    onSearchMobile: ({ text }) => {
        console.log(text)
    },
    wordings,
}

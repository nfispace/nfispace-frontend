import { faBars, faWallet, faXmark } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import debounce from 'lodash.debounce'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'

import Button from '@marketplace/secondary-nft-uikit/src/components/atoms/Button/Button'
import { Logo } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/Logo/Logo'
import { MagnifyingGlassIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/MagnifyingGlassIcon/MagnifyingGlassIcon'
import type { IRecentSearch } from '@marketplace/secondary-nft-uikit/src/components/molecules/RecentSearch/RecentSearch'
import { SearchState } from '@marketplace/secondary-nft-uikit/src/components/organisms/SearchBar'

import {
    CollectionApiAPISearchCollectionListResponse,
    NftApiAPISearchNftResponse,
    WalletApiAPISearchWalletResponse
} from '@services/secondary/data-contracts'
import { useSearchCollectionApi } from '@hooks/swr-api/collectionApi'
import { useSearcNFTApi } from '@hooks/swr-api/nftApi'
import { useSearchUserApi } from '@hooks/swr-api/userApi'
import useAddToast from '@hooks/useAddToast'
import { useLogoutMetamask } from '@hooks/useLogoutWeb3'
import useScreenSizeTailwind, { ScreenSize } from '@hooks/useScreenSizeTailwind'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { hideText } from '@utils/hideText'
import { recentSearchHistory } from '@utils/local-storage-helper'

import CartModalWrapper from './CartModalWrapper'

const Skeleton = dynamic(() =>
    import('@marketplace/secondary-nft-uikit/src/components/atoms/Skeleton/Skeleton').then((mod) => mod.Skeleton)
)
const SearchBar = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/SearchBar/SearchBar'))
const UserMenu = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/UserMenu/UserMenu'), {
    ssr: false
})

// const FontAwesomeIcon = dynamic(() => import('@fortawesome/react-fontawesome').then((mod) => mod.FontAwesomeIcon))
interface INavBarProps {
    onConnect: () => void
}

const NavBar = (props: INavBarProps) => {
    const { onConnect } = props

    const MAXIMUM_RECENTS_HISTORY = 5
    const MAXIMUM_LIMIT_SEARCH = 5
    const { t } = useTranslation()
    const addToast = useAddToast()
    const screenSize = useScreenSizeTailwind()

    const { searchCollectionData, searchCollectionTrigger, searchCollectionMutating, resetCollectionData } =
        useSearchCollectionApi()
    const { searchUserData, searchUserTrigger, searchUserMutating, resetUserData } = useSearchUserApi()
    const { searchNFTData, searchNFTTrigger, searchNFTMutating, resetNFTData } = useSearcNFTApi()
    const { walletAddress, isLoggedIn, isLoading: authLoading, profileImage } = useSelector(appSelectorAuthenicationData)

    const recentSearch = recentSearchHistory.load() as string

    const [showMobileMenu, setShowMobileMenu] = useState(false)

    const [isShowSearchResult, setShowSearchResult] = useState(false)
    const [isLoading, setLoading] = useState(false)

    const [searchState, setSearchState] = useState<SearchState>()
    const [historyList, setHistorySearch] = useState<Array<IRecentSearch>>([])
    const [searchText, setSearchText] = useState<string>('')

    const handleClickSearch = () => {
        if (recentSearch) {
            let result: Array<any> = JSON.parse(recentSearch)
            setHistorySearch(result)
            setShowSearchResult(!isShowSearchResult)
            setSearchState(SearchState?.SuccessRecent)
        } else {
            if (searchText) {
                setShowSearchResult(!isShowSearchResult)
            }
            setHistorySearch([])
        }
    }

    const handleOpenSearchBarMobile = () => {
        setShowSearchResult(!isShowSearchResult)
        if (recentSearch) {
            let result: Array<any> = JSON.parse(recentSearch)
            setHistorySearch(result)
            setSearchState(SearchState?.SuccessRecent)
        } else {
            setHistorySearch([])
        }
    }

    const handleCloseDrawerSearchMobile = () => {
        resetCollectionData()
        resetNFTData()
        resetUserData()
        setSearchText('')
        setShowSearchResult(!isShowSearchResult)
    }

    const handleRemoveRecent = (index: number) => {
        let recents = [...historyList]
        if (historyList?.length > 1) {
            recents.splice(index, 1)
            recentSearchHistory.set(JSON.stringify(recents))
        } else {
            recents.splice(index, 1)
            recentSearchHistory.reset()
        }
        if (recents?.length === 0 || !recents) setSearchState(SearchState?.NoRecentSEARCH)

        setHistorySearch(recents)
    }

    const fetchData = async (text: string) => {
        let fetch: Array<
            Promise<NftApiAPISearchNftResponse | CollectionApiAPISearchCollectionListResponse | WalletApiAPISearchWalletResponse>
        > = []
        if (text) {
            // A failed search shows as no results for that group rather than rejecting the batch.
            const options = { throwOnError: false } as const
            fetch.push(searchCollectionTrigger({ limit: MAXIMUM_LIMIT_SEARCH, name: text?.trim() }, options))
            fetch.push(searchNFTTrigger({ limit: MAXIMUM_LIMIT_SEARCH, name: text?.trim() }, options))
            fetch.push(searchUserTrigger({ limit: MAXIMUM_LIMIT_SEARCH, wallet_address: text?.trim() }, options))
        }

        await Promise.all(fetch)
        setLoading(false)
    }

    const debouncedSearch = useCallback(
        debounce((text: string) => {
            fetchData(text)
        }, 2000),
        []
    )

    useEffect(() => {
        // !isShowSearchResult is to prevent no result from displaying when user clicks clear all button
        if (searchNFTMutating || searchCollectionMutating || searchUserMutating || !searchText || !isShowSearchResult) return

        if (
            (searchNFTData !== undefined && searchNFTData?.nfts?.length !== 0) ||
            (searchCollectionData !== undefined && searchCollectionData?.collection?.length !== 0) ||
            (searchUserData !== undefined && searchUserData?.wallets?.length !== 0)
        ) {
            setSearchState(SearchState.SUCCESS)
        } else if (
            !searchCollectionMutating &&
            !searchCollectionMutating &&
            !searchUserMutating &&
            (searchNFTData?.nfts?.length === 0 ||
                searchCollectionData?.collection?.length === 0 ||
                searchUserData?.wallets?.length === 0)
        ) {
            setSearchState(SearchState.NoResult)
        }
    }, [searchNFTData, searchCollectionData, searchUserData, isShowSearchResult])

    const handleClearSearchMobile = () => {
        // case : delete input search bar should be clear and search result should be show recent search
        resetCollectionData()
        resetNFTData()
        resetUserData()
        setSearchText('')
        const currrentRecentSearch = recentSearchHistory.load() as string
        if (currrentRecentSearch) {
            setSearchState(SearchState?.SuccessRecent)
        }
    }

    const handleClearSearchDesktop = () => {
        // case : delete input search bar should be clear and search result should be show recent search
        resetCollectionData()
        resetNFTData()
        resetUserData()
        setSearchText('')
        const currrentRecentSearch = recentSearchHistory.load() as string
        // if have recent search should be show recent search
        if (currrentRecentSearch) {
            setSearchState(SearchState?.SuccessRecent)
        } else {
            // if not have recent search should be close search bar
            setShowSearchResult(false)
        }
    }

    const handleSearchDesktop = (text: string) => {
        setSearchText(text)
        if (text !== '') {
            setSearchState(SearchState.Searching)
            setLoading(true)
            setShowSearchResult(true)
            debouncedSearch(text)
        } else {
            handleClearSearchDesktop()
        }
    }

    const handleSearchMobile = (text: string) => {
        setSearchText(text)
        if (text !== '') {
            setSearchState(SearchState.Searching)
            setLoading(true)
            setShowSearchResult(true)
            debouncedSearch(text)
        } else {
            handleClearSearchMobile()
        }
    }

    const handleSetRecent = (data: IRecentSearch) => {
        setShowSearchResult(false)
        let newRecent: Array<IRecentSearch> = [...historyList]
        let index = historyList.findIndex((d) => d?.id === data?.id)
        if (index < 0) {
            if (newRecent.length >= MAXIMUM_RECENTS_HISTORY) {
                newRecent.splice(historyList?.length - 1, 1)
            }
        } else {
            newRecent.splice(index, 1)
        }
        newRecent = Array<IRecentSearch>(data).concat(newRecent)
        setHistorySearch(newRecent)
        recentSearchHistory.set(JSON.stringify(newRecent))

        resetCollectionData()
        resetNFTData()
        resetUserData()
    }

    useEffect(() => {
        if (!searchNFTMutating && !searchCollectionMutating && !searchUserMutating) {
            setLoading(false)
        }
    }, [searchNFTMutating, searchCollectionMutating, searchUserMutating])

    const navBarPlaceHolder = useMemo(() => {
        if (screenSize === ScreenSize.Mobile) return t('secondary:NAV_SEARCH_PLACE_HOLDER_MINI')
        else return t('secondary:NAV_SEARCH_PLACE_HOLDER')
    }, [screenSize])

    const handleClickOutside = () => {
        setShowSearchResult(false)
    }

    const handleLogoutMetamask = useLogoutMetamask()

    return (
        <>
            <div className='flex w-full justify-center'>
                <div
                    className={`bg-colors-background-primary fixed top-0 z-[500] flex h-[80px] w-full justify-center shadow-[rgba(16,24,40,0.04)_0px_1px_3px_0px] ${
                        showMobileMenu ? 'mobile:hidden tablet:hidden' : 'block'
                    }`}
                >
                    <div className='py-spacing-xl desktop:px-12 gap-spacing-3xl flex  h-full w-full max-w-[1920px] justify-between px-4'>
                        <div className='gap-spacing-3xl flex w-full items-center'>
                            <Link aria-label='NFI Space Link and Logo desktop' href={'/'}>
                                <Logo className='min-w-[100px]' />
                            </Link>
                            <div className='w-full'>
                                <SearchBar
                                    historyList={historyList}
                                    isLoading={isLoading}
                                    numberOfSkeleton={MAXIMUM_LIMIT_SEARCH}
                                    onClearSearchDesktop={handleClearSearchDesktop}
                                    onClearSearchMobile={handleClearSearchMobile}
                                    onClickOutside={handleClickOutside}
                                    onClickRecently={(data: IRecentSearch) => {
                                        handleSetRecent(data)
                                        setShowSearchResult(false)
                                    }}
                                    onClickSearch={handleClickSearch}
                                    onCloseDrawer={handleCloseDrawerSearchMobile}
                                    onRemoveRecent={handleRemoveRecent}
                                    onSearchDesktop={(params: { text: string }) => handleSearchDesktop(params.text)}
                                    onSearchMobile={(params: { text: string }) => handleSearchMobile(params.text)}
                                    onSetRecent={handleSetRecent}
                                    placeHolder={navBarPlaceHolder}
                                    resultType={searchState}
                                    searchResult={{
                                        nfts: searchNFTData,
                                        collections: searchCollectionData,
                                        accounts: searchUserData,
                                        found:
                                            searchNFTData?.nfts?.length !== 0 ||
                                            searchCollectionData?.collection?.length !== 0 ||
                                            searchUserData?.wallets.length !== 0
                                                ? true
                                                : false
                                    }}
                                    showSearch={isShowSearchResult}
                                    wordings={{
                                        searching: t('secondary:SEARCHING'),
                                        recently: t('secondary:RECENTLY'),
                                        noRecentlySearch: t('secondary:NO_RECENTLY_SEARCH'),
                                        searchNotFound: t('secondary:SEARCH_NOT_FOUND'),
                                        collections: t('secondary:COLLECTIONS'),
                                        nfts: t('secondary:NFTS'),
                                        accounts: t('secondary:COMMON_ACCOUNT_UPPER_CAP')
                                    }}
                                />
                            </div>
                        </div>
                        <div className='desktop:gap-spacing-xl flex items-center'>
                            {authLoading ? (
                                <Skeleton
                                    active
                                    className='rounded-radius-4xl desktop:block hidden w-[278px]'
                                    height={48}
                                    type={'square'}
                                />
                            ) : !isLoggedIn ? (
                                <div className='desktop:block hidden'>
                                    <Button
                                        childrenClassName='typo-body2-med'
                                        customHeight='h-[44px]'
                                        customWidth='w-[160px]'
                                        onClick={onConnect}
                                        type='primary'
                                    >
                                        {t('secondary:COMMON_CONNECT_WALLET')}
                                    </Button>
                                </div>
                            ) : (
                                <div className='desktop:block hidden w-full'>
                                    <UserMenu
                                        onClickMyNFT={() => {}}
                                        onCopy={async (text) => {
                                            await navigator.clipboard.writeText(text)

                                            addToast({
                                                context: t('secondary:COMMON_COPIED') + ' ' + hideText(text),
                                                type: 'success'
                                            })
                                        }}
                                        onDisconnect={() => {
                                            setShowMobileMenu(false)
                                            handleLogoutMetamask()
                                        }}
                                        tokenUrlImage={profileImage}
                                        walletAddress={walletAddress}
                                        width='w-[218px]'
                                        wordings={{
                                            copy: t('secondary:COMMON_COPY'),
                                            disconnect: t('secondary:COMMON_DISCONNECT'),
                                            myNft: t('secondary:COMMON_MY_NFT')
                                        }}
                                    />
                                </div>
                            )}
                            {/* Note : search button hidden on desktop */}
                            <button
                                aria-label='navbar-search-button'
                                className='desktop:hidden flex h-[40px] w-[40px] items-center justify-center'
                                onClick={handleOpenSearchBarMobile}
                            >
                                <MagnifyingGlassIcon color='var(--colors-foreground-secondary)' size={20} />
                            </button>
                            {/* Note : cart button */}
                            <div className='desktop:min-w-11 desktop:max-w-11 desktop:h-11 flex h-10 min-w-10 max-w-10 items-center justify-center'>
                                <CartModalWrapper />
                            </div>
                            {/* Note : hamburger menu hidden on desktop */}
                            <button
                                aria-label='navbar-show-mobile-menu-button'
                                className='desktop:hidden flex h-[40px] w-[40px] items-center justify-center'
                                onClick={() => {
                                    setShowMobileMenu(true)
                                }}
                            >
                                <FontAwesomeIcon className='text-colors-foreground-secondary h-[20px] w-[20px]' icon={faBars} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Note : mobile drawer menu */}
            <div
                className={`desktop:hidden min-w-screen px-spacing-xl py-spacing-xl bg-colors-background-primary fixed left-0 right-0 top-0 z-[999] min-h-screen transform overflow-hidden transition-all duration-200 ease-out ${
                    showMobileMenu
                        ? 'mobile:modal-open tablet:modal-open desktop:translate-x-full translate-x-0'
                        : 'translate-x-full'
                }`}
            >
                {/* Note : mobile title */}
                <div className='flex h-[48px] items-center justify-between'>
                    {/* Note : logo */}
                    <Link aria-label='NFI Space Link and Logo mobile' href={'/'}>
                        <Logo className='min-w-[132px]' />
                    </Link>

                    {/* Note : close button */}
                    <button
                        aria-label='button x mark'
                        className='ms-auto inline-flex h-[40px] w-[40px] items-center justify-center rounded-lg bg-transparent'
                        data-modal-hide='default-modal'
                        onClick={() => setShowMobileMenu(false)}
                        type='button'
                    >
                        <FontAwesomeIcon className='text-colors-foreground-secondary w-[15px] font-bold' icon={faXmark} />
                    </button>
                </div>

                {/* Note : mobile user collapse menu */}
                <div className='mt-10 w-full'>
                    {!isLoggedIn ? (
                        <div className='flex flex-col items-center justify-center gap-6'>
                            <div className='bg-colors-background-tertiary text-colors-text-on-brand flex h-[100px] w-[100px] items-center justify-center rounded-full'>
                                <FontAwesomeIcon className='h-[38px] w-[39px]' icon={faWallet} />
                            </div>
                            <div className='flex flex-col items-center justify-start'>
                                <p className='text-colors-text-primary typo-h4-semi'>
                                    {t('secondary:COMMON_PLEASE_CONNECT_WALLET')}
                                </p>
                                <p className='text-colors-text-secondary typo-body3-reg'>
                                    {t('secondary:COMMON_CONNECT_WALLET_FIND_NFT')}
                                </p>
                            </div>
                            {/* Note : mobile button connect */}
                            <div className='mobile:px-8 tablet:px-[50px] w-full'>
                                <Button
                                    childrenClassName='typo-body2-semi text-colors-text-on-brand'
                                    customWidth='w-full'
                                    onClick={() => {
                                        setShowMobileMenu(false)
                                        onConnect()
                                    }}
                                    type='primary'
                                >
                                    {t('secondary:COMMON_CONNECT_WALLET')}
                                </Button>
                            </div>
                        </div>
                    ) : (
                        <UserMenu
                            onClickMyNFT={() => setShowMobileMenu(false)}
                            onCopy={async (text) => {
                                await navigator.clipboard.writeText(text)

                                addToast({
                                    context: t('secondary:COMMON_COPIED') + ' ' + hideText(text),
                                    type: 'success'
                                })
                            }}
                            onDisconnect={() => {
                                setShowMobileMenu(false)
                                handleLogoutMetamask()
                            }}
                            tokenUrlImage={profileImage}
                            walletAddress={walletAddress}
                            wordings={{
                                copy: t('secondary:COMMON_COPY'),
                                disconnect: t('secondary:COMMON_DISCONNECT'),
                                myNft: t('secondary:COMMON_MY_NFT')
                            }}
                        />
                    )}
                </div>
            </div>
        </>
    )
}

export default NavBar

import debounce from 'lodash.debounce'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useCallback } from 'react'

import {
    CollectionApiAPISearchCollectionListResponse,
    NftApiAPISearchNftResponse,
    WalletApiAPISearchWalletResponse,
} from '@marketplace/secondary-nft/src/services/secondary/data-contracts'

import useClickOutside from '../../../hooks/useClickOutside'
import { ChevronLeftIcon } from '../../atoms/Icons/ChevronLeftIcon'
import { NoDataIcon } from '../../atoms/Icons/NoDataIcon'
import { AvatarWithLabel } from '../../molecules/AvatarWithLabel'
import Input from '../../molecules/Input/Input'
import RecentSearch, { IRecentSearch } from '../../molecules/RecentSearch/RecentSearch'

const Drawer = dynamic(() => import('../../molecules/Drawer/Drawer'), { ssr: false })

export enum SearchState {
    Searching = 'SEARCHING',
    NoResult = 'NO_RESULT_SEARCH',
    NoRecentSEARCH = 'NO_RECENT_SEARCH',
    SuccessRecent = 'SUCCESS_RECENT_SEARCH',
    SUCCESS = 'SUCCESS',
}

export interface INftSearchDetail {
    listOnPrimary: boolean
    totalSupply?: number
    tokenNo: string
    src: string
    name: string
    listing: boolean
    isVerify: boolean
    link: string
    srcType: 'IMAGE' | 'IDENTICON' | 'VIDEO'
}

export interface IAccountItemProps {
    name: string
    link: string
    walletAddress: string
    avatar: {
        src?: string
        type: 'IMAGE' | 'IDENTICON' | 'VIDEO'
    }
}

export interface ISearchBarProps {
    showSearch?: boolean
    isLoading?: boolean
    historyList?: Array<IRecentSearch>
    resultType?: SearchState
    searchResult?: {
        nfts?: NftApiAPISearchNftResponse
        collections?: CollectionApiAPISearchCollectionListResponse
        accounts?: WalletApiAPISearchWalletResponse
        found?: boolean
    }
    wordings: {
        searching: string
        recently: string
        noRecentlySearch: string
        searchNotFound: string
        collections: string
        nfts: string
        accounts: string
    }
    placeHolder: string
    numberOfSkeleton?: number
    onClearSearchDesktop?: () => void
    onClearSearchMobile?: () => void
    onSearchDesktop: (params: { text: string }) => void
    onSearchMobile: (params: { text: string }) => void
    onClickSearch: () => void
    onRemoveRecent: (index: number) => void
    onSetRecent: (data: IRecentSearch) => void
    onClickOutside: () => void
    onBlur?: () => void
    onClickRecently?: (data: IRecentSearch) => void
    onCloseDrawer: () => void
}

export const SearchBar = (props: ISearchBarProps) => {
    const {
        showSearch,
        historyList,
        isLoading,
        resultType,
        searchResult,
        numberOfSkeleton,
        placeHolder,
        onSearchDesktop,
        onSearchMobile,
        onRemoveRecent,
        onClickSearch,
        onSetRecent,
        onClearSearchDesktop,
        onClearSearchMobile,
        onClickOutside,
        wordings,
        onBlur,
        onClickRecently,
        onCloseDrawer,
    } = props

    const debouncedSearchMobile = useCallback(
        debounce((params: { text: string }) => {
            onSearchMobile(params)
        }, 800),
        [],
    )

    const debouncedSearchDesktop = useCallback(
        debounce((params: { text: string }) => {
            onSearchDesktop(params)
        }, 800),
        [],
    )

    const handleSearch = (event: React.ChangeEvent<HTMLInputElement>, device: 'DESKTOP' | 'MOBILE') => {
        if (device === 'DESKTOP') {
            debouncedSearchDesktop({ text: event?.target?.value })
        } else if (device === 'MOBILE') {
            debouncedSearchMobile({ text: event?.target?.value })
        }
    }

    const searchBarRef = useClickOutside<HTMLDivElement>({ handler: onClickOutside, isEnabled: showSearch })
    return (
        <div className={`relative flex flex-col items-start justify-start`} onBlur={onBlur} ref={searchBarRef}>
            <div className='hidden w-full desktop:block'>
                <Input
                    className='z-10 h-11 w-full border border-colors-border-primary bg-colors-background-primary text-colors-text-secondary shadow-shadow-xs placeholder:typo-body2-reg desktop:block'
                    defaultValue=''
                    onChange={(e) => {
                        handleSearch(e, 'DESKTOP')
                    }}
                    onClearSearch={() => {
                        onClearSearchDesktop?.()
                    }}
                    onClick={() => {
                        onClickSearch()
                    }}
                    placeholder={placeHolder}
                    regex=''
                    type='search'
                />
            </div>

            {/** desktop search result section */}
            <div
                className={`top-12 -z-50 hidden w-full px-spacing-3xl py-spacing-xl transition-all duration-300 ease-in-out desktop:visible desktop:absolute desktop:flex desktop:flex-col ${
                    showSearch
                        ? 'max-h-[572px] translate-y-0 bg-colors-background-tertiary opacity-100 shadow-shadow-sm'
                        : `max-h-0 min-h-0 -translate-y-[20px] opacity-0`
                } ${
                    resultType === SearchState.NoRecentSEARCH || resultType === SearchState.NoResult
                        ? 'items-center justify-center'
                        : 'items-start justify-start'
                } no-scrollbar gap-spacing-xl overflow-scroll rounded-radius-2xl`}
            >
                {/* show history when not search */}
                {resultType === SearchState.SuccessRecent && (
                    <div className='flex w-full flex-col items-start justify-start gap-spacing-xl'>
                        <p className='typo-body3-med text-colors-text-tertiary'>{wordings?.recently}</p>
                        {historyList?.map((e, i) => {
                            return (
                                <RecentSearch
                                    index={i}
                                    isVerify={e?.isVerify}
                                    key={`recently-label-${i}`}
                                    link={e?.link}
                                    name={e?.name}
                                    onClickRecently={() => onClickRecently?.(e)}
                                    onRemoveRecent={onRemoveRecent}
                                    src={e?.src}
                                    srcType={e?.srcType}
                                    type={e?.type}
                                />
                            )
                        })}
                    </div>
                )}
                {resultType === SearchState.NoRecentSEARCH && (
                    <div className='flex w-full flex-col items-center justify-center gap-spacing-xl'>
                        <NoDataIcon size={80} />
                        <p className='text-lg font-bold text-colors-text-primary'>{wordings?.noRecentlySearch}</p>
                    </div>
                )}
                <div className='flex h-full w-full flex-col items-start justify-start gap-spacing-xl'>
                    {isLoading && resultType === SearchState.Searching && (
                        <>
                            <div className='flex w-full flex-col gap-spacing-xl'>
                                <div className='typo-body3-med text-colors-text-tertiary'>{wordings?.collections}</div>
                                {Array.from(Array(numberOfSkeleton))?.map((_, i) => (
                                    <div
                                        className='flex w-full rounded-xl bg-colors-background-primary p-2 hover:text-colors-text-secondary'
                                        key={`skeleton-collection-` + i}
                                    >
                                        <AvatarWithLabel
                                            circle={false}
                                            isLoading={true}
                                            radius='rounded-radius-sm'
                                            size={40}
                                            type='IMAGE'
                                        />
                                    </div>
                                ))}
                            </div>
                            <div className='flex w-full flex-col gap-spacing-xl'>
                                <div className='typo-body3-med text-colors-text-tertiary'>{wordings?.nfts}</div>
                                {Array.from(Array(numberOfSkeleton))?.map((_, i) => (
                                    <div
                                        className='flex w-full rounded-xl bg-colors-background-primary p-2 hover:text-colors-text-secondary'
                                        key={`skeleton-nft-` + i}
                                    >
                                        <AvatarWithLabel
                                            circle={false}
                                            isLoading={true}
                                            radius='rounded-radius-sm'
                                            size={40}
                                            type='IMAGE'
                                        />
                                    </div>
                                ))}
                            </div>
                            <div className='flex w-full flex-col gap-spacing-xl'>
                                <div className='typo-body3-med text-colors-text-tertiary'>{wordings?.accounts}</div>
                                {Array.from(Array(numberOfSkeleton))?.map((_, i) => (
                                    <div
                                        className='flex w-full rounded-xl bg-colors-background-primary p-2 hover:text-colors-text-secondary'
                                        key={`skeleton-account-` + i}
                                    >
                                        <AvatarWithLabel
                                            circle={false}
                                            isLoading={true}
                                            radius='rounded-radius-sm'
                                            size={40}
                                            type='IMAGE'
                                        />
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                    {(resultType === SearchState.SUCCESS || resultType === SearchState.SuccessRecent) &&
                        searchResult?.collections?.collection &&
                        searchResult?.collections?.collection?.length > 0 && (
                            <div className='flex w-full flex-col gap-spacing-xl'>
                                <p className='typo-body3-med text-colors-text-tertiary'>{wordings?.collections}</p>
                                {searchResult?.collections?.collection?.map((e, i) => {
                                    const link = `/collection/` + e?.contract_address
                                    return (
                                        <Link
                                            aria-label={`search-collection-${e?.name}`}
                                            className='flex w-full cursor-pointer rounded-xl p-2 hover:bg-colors-background-primary hover:text-colors-text-secondary'
                                            href={link}
                                            key={`search-collection-${i}`}
                                            onClick={() => {
                                                onSetRecent({
                                                    id: e?.contract_address,
                                                    index: i,
                                                    type: 'COLLECTION',
                                                    link: link,
                                                    name: e?.name,
                                                    src: e?.image,
                                                    // todo: function filter image type by file (gif, png, jpg)
                                                    srcType: 'IMAGE',
                                                    isVerify: e?.is_official,
                                                })
                                            }}
                                        >
                                            <AvatarWithLabel
                                                circle={false}
                                                isVerify={e?.is_official}
                                                key={`img-avatar-with-label-${i}`}
                                                label={e?.name}
                                                labelClass='w-full'
                                                link={link}
                                                linkClass='overflow-hidden'
                                                radius='rounded-radius-sm'
                                                size={40}
                                                spacingClass='gap-spacing-xl overflow-hidden'
                                                src={e?.image}
                                                // todo: function filter image type by file (gif, png, jpg)
                                                type='IMAGE'
                                            />
                                        </Link>
                                    )
                                })}
                            </div>
                        )}

                    {/* NFT Result */}
                    {(resultType === SearchState.SUCCESS || resultType === SearchState.SuccessRecent) &&
                        searchResult?.nfts?.nfts &&
                        searchResult?.nfts?.nfts?.length > 0 && (
                            <div className='flex w-full flex-col gap-spacing-xl'>
                                <p className='typo-body3-med text-colors-text-tertiary'>{wordings?.nfts}</p>
                                {searchResult?.nfts?.nfts?.map((e, i) => {
                                    const link = `/nft/` + e?.id
                                    return (
                                        <Link
                                            aria-label={`search-nft-${e?.name}`}
                                            className='flex w-full cursor-pointer rounded-xl p-2 hover:bg-colors-background-primary hover:text-colors-text-secondary'
                                            href={link}
                                            key={`search-nft-${i}`}
                                            onClick={() =>
                                                onSetRecent({
                                                    id: e?.contract_address,
                                                    index: i,
                                                    type: 'NFT',
                                                    link: link,
                                                    name: e?.name,
                                                    src: e?.image,
                                                    // todo: function filter image type by file (gif, png, jpg)
                                                    srcType: 'IMAGE',
                                                })
                                            }
                                        >
                                            <AvatarWithLabel
                                                circle={false}
                                                key={`img-avatar-with-label-${i}`}
                                                label={e?.name}
                                                labelClass='w-full'
                                                link={link}
                                                linkClass='overflow-hidden'
                                                radius='rounded-radius-sm'
                                                size={40}
                                                spacingClass='gap-spacing-xl overflow-hidden'
                                                src={e?.image}
                                                type='IMAGE'
                                                // todo: function filter image type by file (gif, png, jpg)
                                            />
                                        </Link>
                                    )
                                })}
                            </div>
                        )}

                    {/* Account Result */}
                    {(resultType === SearchState.SUCCESS || resultType === SearchState.SuccessRecent) &&
                        searchResult?.accounts?.wallets &&
                        searchResult?.accounts?.wallets?.length > 0 && (
                            <div className='flex w-full flex-col gap-spacing-xl'>
                                <p className='typo-body3-med text-colors-text-tertiary'>{wordings?.accounts}</p>

                                {searchResult?.accounts?.wallets?.map((e, i) => {
                                    const link = `/profile/` + e?.wallet_address
                                    return (
                                        <Link
                                            aria-label={`search-user-${e?.wallet_address}`}
                                            className='flex w-full cursor-pointer rounded-xl p-2 hover:bg-colors-background-primary hover:text-colors-text-secondary'
                                            href={link}
                                            key={`search-user-${i}`}
                                            onClick={() =>
                                                onSetRecent({
                                                    id: e?.wallet_address,
                                                    index: i,
                                                    type: 'ACCOUNT',
                                                    link: link,
                                                    name: e?.wallet_address,
                                                    src: e?.wallet_address || '',
                                                    // todo: function filter image type by file (gif, png, jpg)
                                                    srcType: 'IDENTICON',
                                                })
                                            }
                                        >
                                            <AvatarWithLabel
                                                circle={false}
                                                isVerify={false}
                                                key={`img-avatar-label-${i}`}
                                                label={e?.wallet_address}
                                                labelClass='w-full'
                                                link={link}
                                                linkClass='overflow-hidden'
                                                radius='rounded-radius-sm'
                                                size={40}
                                                spacingClass='gap-spacing-xl overflow-hidden'
                                                src={e?.wallet_address?.toLowerCase() || ''}
                                                // todo: function filter image type by file (gif, png, jpg)
                                                type={'IDENTICON'}
                                            />
                                        </Link>
                                    )
                                })}
                            </div>
                        )}
                </div>

                {/* when no result search */}
                {resultType === SearchState.NoResult && (
                    <>
                        <div className='flex w-full flex-col items-center justify-center gap-spacing-xl'>
                            <NoDataIcon size={80} />
                            <p className='text-lg font-bold text-colors-text-primary'>{wordings?.searchNotFound}</p>
                        </div>
                        <div />
                    </>
                )}
            </div>

            {/** tablet and mobile search result section */}
            {showSearch && (
                <Drawer
                    containerClass='bg-colors-background-primary'
                    isFullScreen={true}
                    isScroll={false}
                    isShowCloseButton={false}
                    onClear={onClickSearch}
                    paddingClass='pt-[27px]'
                    radiusClass='rounded-none'
                    visible={showSearch}
                >
                    <div className='flex flex-col items-start justify-start'>
                        <div className='flex w-full items-center justify-start'>
                            <div className='cursor-pointer px-[10px] py-[14px]' onClick={onCloseDrawer}>
                                <ChevronLeftIcon color='var(--colors-text-secondary)' size={16} />
                            </div>

                            <Input
                                className='h-11 w-full text-ellipsis border border-colors-border-primary bg-colors-background-primary text-colors-text-secondary shadow-shadow-xs placeholder:typo-body2-reg'
                                defaultValue=''
                                onChange={(e) => {
                                    handleSearch(e, 'MOBILE')
                                }}
                                onClearSearch={() => {
                                    onClearSearchMobile?.()
                                }}
                                placeholder={placeHolder}
                                regex=''
                                type='search'
                            />
                        </div>
                        <div
                            className={`flex w-full flex-col py-spacing-3xl desktop:hidden ${
                                resultType === SearchState.Searching ||
                                resultType === SearchState.NoRecentSEARCH ||
                                !searchResult?.found
                                    ? 'items-center justify-center'
                                    : 'items-start justify-start'
                            } no-scrollbar overflow-scroll`}
                        >
                            {/* show history when not search */}
                            {resultType === SearchState.SuccessRecent && (
                                <div className='flex w-full flex-col items-start justify-start gap-spacing-xl'>
                                    <p className='typo-body3-med text-colors-text-tertiary'>{wordings?.recently}</p>
                                    {historyList?.map((e, i) => {
                                        return (
                                            <RecentSearch
                                                id={e?.id}
                                                index={i}
                                                isVerify={e?.isVerify}
                                                key={`recently-label-${i}`}
                                                link={e?.link}
                                                name={e?.name}
                                                onClickRecently={() => onClickRecently?.(e)}
                                                onRemoveRecent={onRemoveRecent}
                                                src={e?.src}
                                                srcType={e?.srcType}
                                                type={e?.type}
                                            />
                                        )
                                    })}
                                </div>
                            )}

                            {resultType === SearchState.NoRecentSEARCH && (
                                <div className='flex w-full flex-col items-center justify-center gap-spacing-xl'>
                                    <NoDataIcon size={80} />
                                    <p className='text-lg font-bold text-colors-text-primary'>{wordings?.noRecentlySearch}</p>
                                </div>
                            )}

                            {/* when no result search */}
                            {!searchResult?.found ? (
                                <div className='flex w-full flex-col items-center justify-center gap-spacing-xl'>
                                    <NoDataIcon size={80} />
                                    <p className='text-lg font-bold text-colors-text-primary'>{wordings?.searchNotFound}</p>
                                </div>
                            ) : (
                                <div className='flex h-[calc(100dvh-119px)] w-full flex-col items-start justify-start gap-spacing-xl overflow-auto'>
                                    {isLoading && resultType === SearchState.Searching && (
                                        <>
                                            <div className='flex w-full flex-col gap-spacing-xl'>
                                                <div className='typo-body3-med text-colors-text-tertiary'>
                                                    {wordings?.collections}
                                                </div>
                                                {Array.from(Array(numberOfSkeleton))?.map((_, i) => (
                                                    <div
                                                        className='flex w-full cursor-pointer rounded-xl p-2 hover:bg-colors-background-primary hover:text-colors-text-secondary'
                                                        key={`skeleton-collection-` + i}
                                                    >
                                                        <AvatarWithLabel
                                                            circle={false}
                                                            isLoading={true}
                                                            radius='rounded-radius-sm'
                                                            size={40}
                                                            type='IMAGE'
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                            <div className='flex w-full flex-col gap-spacing-xl'>
                                                <div className='typo-body3-med text-colors-text-tertiary'>
                                                    {wordings?.nfts}
                                                </div>
                                                {Array.from(Array(numberOfSkeleton))?.map((_, i) => (
                                                    <div
                                                        className='flex w-full cursor-pointer rounded-xl p-2 hover:bg-colors-background-primary hover:text-colors-text-secondary'
                                                        key={`skeleton-nft-` + i}
                                                    >
                                                        <AvatarWithLabel
                                                            circle={false}
                                                            isLoading={true}
                                                            radius='rounded-radius-sm'
                                                            size={40}
                                                            type='IMAGE'
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                            <div className='flex w-full flex-col gap-spacing-xl'>
                                                <div className='typo-body3-med text-colors-text-tertiary'>
                                                    {wordings?.accounts}
                                                </div>
                                                {Array.from(Array(numberOfSkeleton))?.map((_, i) => (
                                                    <div
                                                        className='flex w-full cursor-pointer rounded-xl p-2 hover:bg-colors-background-primary hover:text-colors-text-secondary'
                                                        key={`skeleton-account-` + i}
                                                    >
                                                        <AvatarWithLabel
                                                            circle={false}
                                                            isLoading={true}
                                                            radius='rounded-radius-sm'
                                                            size={40}
                                                            type='IMAGE'
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        </>
                                    )}
                                    {/* Collection Result */}
                                    {(resultType === SearchState.SUCCESS || resultType === SearchState.SuccessRecent) &&
                                        searchResult?.collections?.collection &&
                                        searchResult?.collections?.collection?.length > 0 && (
                                            <div className='flex w-full flex-col gap-spacing-xl'>
                                                <p className='typo-body3-med text-colors-text-tertiary'>
                                                    {wordings?.collections}
                                                </p>
                                                {searchResult?.collections?.collection?.map((e, i) => {
                                                    const link = `/collection/` + e?.contract_address
                                                    return (
                                                        <Link
                                                            aria-label={`search-collection-${e?.name}`}
                                                            className='flex w-full cursor-pointer rounded-xl p-2 hover:bg-colors-background-primary hover:text-colors-text-secondary'
                                                            href={link}
                                                            key={`search-collection-${i}`}
                                                            onClick={() =>
                                                                onSetRecent({
                                                                    id: e?.contract_address,
                                                                    index: i,
                                                                    type: 'COLLECTION',
                                                                    link: link,
                                                                    name: e?.name,
                                                                    src: e?.image,
                                                                    // todo: function filter image type by file (gif, png, jpg)
                                                                    srcType: 'IMAGE',
                                                                })
                                                            }
                                                        >
                                                            <AvatarWithLabel
                                                                circle={false}
                                                                isVerify={e?.is_official}
                                                                key={`img-avatar-with-label-${i}`}
                                                                label={e?.name}
                                                                labelClass='w-full'
                                                                link={link}
                                                                linkClass='overflow-hidden'
                                                                radius='rounded-radius-sm'
                                                                size={40}
                                                                spacingClass='gap-spacing-xl overflow-hidden'
                                                                src={e?.image}
                                                                // todo: function filter image type by file (gif, png, jpg)
                                                                type='IMAGE'
                                                            />
                                                        </Link>
                                                    )
                                                })}
                                            </div>
                                        )}

                                    {/* NFT Result */}
                                    {(resultType === SearchState.SUCCESS || resultType === SearchState.SuccessRecent) &&
                                        searchResult?.nfts?.nfts &&
                                        searchResult?.nfts?.nfts?.length > 0 && (
                                            <div className='flex w-full flex-col gap-spacing-xl'>
                                                <p className='typo-body3-med text-colors-text-tertiary'>{wordings?.nfts}</p>
                                                {searchResult?.nfts?.nfts?.map((e, i) => {
                                                    const link = `/nft/` + e?.id
                                                    return (
                                                        <Link
                                                            aria-label={`search-nft-${e?.name}`}
                                                            className='flex w-full cursor-pointer rounded-xl p-2 hover:bg-colors-background-primary hover:text-colors-text-secondary'
                                                            href={link}
                                                            key={`search-nft-${i}`}
                                                            onClick={() =>
                                                                onSetRecent({
                                                                    id: e?.id,
                                                                    index: i,
                                                                    type: 'NFT',
                                                                    link: link,
                                                                    name: e?.name,
                                                                    src: e?.image,
                                                                    // todo: function filter image type by file (gif, png, jpg)
                                                                    srcType: 'IMAGE',
                                                                })
                                                            }
                                                        >
                                                            <AvatarWithLabel
                                                                circle={false}
                                                                key={`img-avatar-with-label-${i}`}
                                                                label={e?.name}
                                                                labelClass='w-full'
                                                                link={link}
                                                                linkClass='overflow-hidden'
                                                                radius='rounded-radius-sm'
                                                                size={40}
                                                                spacingClass='gap-spacing-xl overflow-hidden'
                                                                src={e?.image}
                                                                // todo: function filter image type by file (gif, png, jpg)
                                                                type='IMAGE'
                                                            />
                                                        </Link>
                                                    )
                                                })}
                                            </div>
                                        )}

                                    {/* Account Result */}
                                    {(resultType === SearchState.SUCCESS || resultType === SearchState.SuccessRecent) &&
                                        searchResult?.accounts?.wallets &&
                                        searchResult?.accounts?.wallets?.length > 0 && (
                                            <div className='flex w-full flex-col gap-spacing-xl'>
                                                <p className='typo-body3-med text-colors-text-tertiary'>
                                                    {wordings?.accounts}
                                                </p>

                                                {searchResult?.accounts?.wallets?.map((e, i) => {
                                                    const link = `/profile/` + e?.wallet_address
                                                    return (
                                                        <Link
                                                            aria-label={`search-user-${e?.wallet_address}`}
                                                            className='flex w-full cursor-pointer rounded-xl p-2 hover:bg-colors-background-primary hover:text-colors-text-secondary'
                                                            href={link}
                                                            key={`search-user-${i}`}
                                                            onClick={() =>
                                                                onSetRecent({
                                                                    id: e?.wallet_address,
                                                                    index: i,
                                                                    type: 'ACCOUNT',
                                                                    link: `/profile/` + e?.wallet_address,
                                                                    name: e?.wallet_address,
                                                                    src: e?.wallet_address || '',
                                                                    // todo: function filter image type by file (gif, png, jpg)
                                                                    srcType: 'IDENTICON',
                                                                })
                                                            }
                                                        >
                                                            <AvatarWithLabel
                                                                circle={false}
                                                                isVerify={false}
                                                                key={`img-avatar-label-${i}`}
                                                                label={e?.wallet_address}
                                                                labelClass='w-full'
                                                                link={link}
                                                                linkClass='overflow-hidden'
                                                                radius='rounded-radius-sm'
                                                                size={40}
                                                                spacingClass='gap-spacing-xl overflow-hidden'
                                                                src={e?.wallet_address?.toLowerCase() || ''}
                                                                // todo: function filter image type by file (gif, png, jpg)
                                                                type={'IDENTICON'}
                                                            />
                                                        </Link>
                                                    )
                                                })}
                                            </div>
                                        )}
                                </div>
                            )}
                        </div>
                    </div>
                </Drawer>
            )}
        </div>
    )
}

export default SearchBar

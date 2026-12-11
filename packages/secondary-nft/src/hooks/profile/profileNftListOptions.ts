import type { Translate } from 'next-translate'

import { ISortItem } from '@components/profile/SidebarFilter'
import { IGetNftList } from '@hooks/swr-api/nftApi'

export const PROFILE_NFT_PAGE_SIZE = 20

export type TProfileNftSort = IGetNftList['sort']
export type TProfileNftOrderBy = IGetNftList['order_by']

export interface IFilterOption {
    key: string
    name: string
}

export interface IProfileNftFilter {
    name?: string
    eventType?: string
    page?: number
    sortBy?: string
}

export interface IProfileNftQuery {
    tab?: string
    status?: string
    name?: string
    sort?: string
    order_by?: string
    page?: string
}

export const buildEventTypeList = (t: Translate): IFilterOption[] => [
    { key: 'all', name: t('secondary:FILTER_ALL') },
    { key: 'list', name: t('secondary:FILTER_LISTED') },
    { key: 'offer', name: t('secondary:FILTER_OFFERS') }
]

export const buildSortList = (t: Translate): ISortItem[] => [
    { key: 'low_to_high', name: t('secondary:SORT_LOW_HIGH'), checked: false },
    { key: 'high_to_low', name: t('secondary:SORT_HIGH_LOW'), checked: false },
    { key: 'received', name: t('secondary:SORT_RECENTLY_RECEIVED'), checked: true },
    { key: 'created_at', name: t('secondary:SORT_RECENTLY_LISTED'), checked: false },
    { key: 'best_offer', name: t('secondary:SORT_BEST_OFFER'), checked: false }
]

/** Index 2 ("recently received") is the row the sort list ships as checked. */
const DEFAULT_SORT_INDEX = 2

/** Which row of the sort list the URL's sort pair selects, or null when the pair matches no row. */
const matchSortIndex = (sort: string, orderBy: string): number | null => {
    if (orderBy === 'best_offer') return 4
    if (orderBy === 'created_at') return 3
    if (orderBy === 'received') return 2
    if (orderBy === 'price' && sort === 'desc') return 1
    if (orderBy === 'price' && sort === 'asc') return 0
    return null
}

/**
 * Shared by the initial state and the filter-change effect so a deep link and a click
 * agree. Unmatched pairs fall back to the default row.
 */
export const resolveSortIndex = (sort: string, orderBy: string) => matchSortIndex(sort, orderBy) ?? DEFAULT_SORT_INDEX

/** The sort label shown in the dropdown for a URL sort pair; null when the pair is not recognised. */
export const resolveSortName = (sortList: ISortItem[], sort: string, orderBy: string): string | null => {
    const index = matchSortIndex(sort, orderBy)
    return index === null ? null : sortList[index]?.name
}

export const checkSortItem = (sortList: ISortItem[], checkedIndex: number): ISortItem[] =>
    sortList.map((item, index) => ({ ...item, checked: index === checkedIndex }))

/** Maps a translated sort label back to the API's sort pair. */
export const sortNameToParams = (t: Translate, sortBy: string): { sort: TProfileNftSort; orderBy: TProfileNftOrderBy } => {
    switch (sortBy) {
        case t('secondary:SORT_LOW_HIGH'):
            return { sort: 'asc', orderBy: 'price' }
        case t('secondary:SORT_HIGH_LOW'):
            return { sort: 'desc', orderBy: 'price' }
        case t('secondary:SORT_RECENTLY_LISTED'):
            return { sort: 'desc', orderBy: 'created_at' }
        case t('secondary:SORT_BEST_OFFER'):
            return { sort: 'desc', orderBy: 'best_offer' }
        default:
            return { sort: 'desc', orderBy: 'received' }
    }
}

/** Filtering and sorting leave `page` out, which drops ?page= and lands the reader on page 1. */
export const buildProfileNftQuery = (
    status: string,
    name: string,
    sort: string,
    orderBy: string,
    page?: number
): IProfileNftQuery => ({
    tab: 'collection',
    status: status || undefined,
    name: name || undefined,
    sort: sort || undefined,
    order_by: orderBy || undefined,
    page: page && page > 1 ? String(page) : undefined
})

export const buildNftListParams = (
    address: string,
    option: {
        name: string
        status: IGetNftList['status']
        sort: TProfileNftSort
        orderBy: TProfileNftOrderBy
        cursor?: string
    }
): IGetNftList => ({
    wallet_address: address?.toLowerCase() || '',
    name: option?.name || '',
    status: option?.status || 'all',
    sort: option?.sort || 'desc',
    order_by: option?.orderBy || 'received',
    limit: PROFILE_NFT_PAGE_SIZE,
    cursor: option?.cursor
})

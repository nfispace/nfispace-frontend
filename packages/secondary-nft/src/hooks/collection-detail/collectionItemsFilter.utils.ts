import { type ParsedUrlQuery } from 'querystring'

import { type Translate } from 'next-translate'

import { type ISortItem } from '@components/profile/SidebarFilter'
import { nftCountFilters, type IGetNftList } from '@hooks/swr-api/nftApi'
import { type IFilterList, type IFilterOption, type IPrice } from '@components/collection-detail/types'

export const ITEMS_PAGE_SIZE = 20

export type TCursorMap = Record<number, string>

/** Filter fields mirrored into the URL so Back from an NFT restores the same grid. */
const FILTER_QUERY_KEYS = ['status', 'name', 'sort', 'order_by', 'currency', 'min_price', 'max_price'] as const

export const buildDefaultFilter = (contractAddress?: string): IGetNftList => ({
    contract_address: contractAddress,
    order_by: 'price',
    sort: 'asc',
    limit: ITEMS_PAGE_SIZE,
    status: 'all',
    attributes: [],
    max_price: undefined,
    min_price: undefined,
    name: undefined,
    currency: undefined
})

export const buildDefaultFilterList = (statusList: IFilterOption[], sortList: ISortItem[]): IFilterList => ({
    STATUS_GROUP: {
        mainKey: 'STATUS_GROUP',
        subKey: statusList[0]?.key,
        text: `${statusList[0]?.name}`
    },
    SORT: {
        mainKey: 'SORT',
        subKey: sortList[0]?.key,
        text: `${sortList[0]?.name}`
    },
    PRICE: {
        mainKey: 'PRICE',
        subKey: 'price',
        text: '',
        price: { min: '', max: '' },
        currency: undefined
    },
    ATTRIBUTES: {
        mainKey: 'ATTRIBURES',
        subKey: 'attributes',
        value: new Map()
    }
})

export const mapSort = (key: string): Pick<IGetNftList, 'order_by' | 'sort'> => {
    switch (key) {
        case 'high_to_low':
            return { order_by: 'price', sort: 'desc' }
        case 'recently_list':
            return { order_by: 'created_at', sort: 'desc' }
        case 'best_offer':
            return { order_by: 'best_offer', sort: 'desc' }
        case 'low_to_high':
        default:
            return { order_by: 'price', sort: 'asc' }
    }
}

/** Inverse of mapSort. */
const sortKeyOf = (f: IGetNftList) => {
    if (f?.order_by === 'best_offer') return 'best_offer'
    if (f?.order_by === 'created_at') return 'recently_list'
    if (f?.order_by === 'price' && f?.sort === 'desc') return 'high_to_low'
    return 'low_to_high'
}

/** Attribute filters travel as "traitType.value"; the value itself may contain dots. */
export const parseAttributeEntry = (entry: string) => {
    const [mainKey, ...rest] = entry.split('.')
    return { mainKey, subKey: rest.join('.') }
}

export const formatPriceLabel = (price: IPrice, currency: string | undefined, t: Translate) => {
    const unit = currency === t('secondary:FILTER_ALL_CURRENCY') ? t('secondary:FILTER_ANY_CURRENCY') : currency || ''
    const { max, min } = price
    if (max && min) return `${min} - ${max} ${unit}`
    if (min) return `> ${min} ${unit}`
    if (max) return `< ${max} ${unit}`
    return ''
}

/** Only values that differ from the default reach the URL, so an unfiltered grid keeps a plain link. */
export const filterToQuery = (f: IGetNftList, defaultFilter: IGetNftList) => {
    const query: Record<string, string | undefined> = {}
    FILTER_QUERY_KEYS.forEach((key) => {
        const value = f?.[key] as string | undefined
        query[key] = value && value !== (defaultFilter[key] as string | undefined) ? value : undefined
    })
    query.attributes = f?.attributes?.length ? f.attributes.join(',') : undefined
    return query
}

/**
 * Reads from router.query rather than window.location because the server fills it too.
 * Reading the location would render an unfiltered bar on the server and a filtered one
 * on the client, and React would discard the server markup to repair the mismatch.
 */
export const readFilterFromQuery = (query: ParsedUrlQuery = {}): Partial<IGetNftList> => {
    const read = (key: string) => {
        const value = query[key]
        return Array.isArray(value) ? value[0] : value
    }

    const restored: Record<string, unknown> = {}
    FILTER_QUERY_KEYS.forEach((key) => {
        const value = read(key)
        if (value) restored[key] = value
    })
    const attributes = read('attributes')?.split(',').filter(Boolean)
    if (attributes?.length) restored.attributes = attributes
    return restored as Partial<IGetNftList>
}

/**
 * /nft/list pages by cursor, so ?page=3 alone cannot restore page 3. The cursors are kept
 * in sessionStorage, keyed by the filters they belong to, so Back from an NFT lands on the
 * same page and Previous still works. A link opened in a new tab has no cursors and falls
 * back to page 1.
 */
export const pageStateKey = (f: IGetNftList) =>
    `nfi:collection-items:${JSON.stringify({ ...nftCountFilters(f), sort: f?.sort, order_by: f?.order_by })}`

export const readStoredCursorMap = (key: string): TCursorMap => {
    if (typeof window === 'undefined') return {}
    try {
        const stored = sessionStorage.getItem(key)
        return stored ? (JSON.parse(stored) as TCursorMap) : {}
    } catch {
        // sessionStorage throws when storage is blocked (private mode, policy)
        return {}
    }
}

export const writeStoredCursorMap = (key: string, cursorMap: TCursorMap) => {
    if (typeof window === 'undefined') return
    try {
        sessionStorage.setItem(key, JSON.stringify(cursorMap))
    } catch {
        // Storage blocked or full: paging still works, only the restore after Back is lost
    }
}

interface IInitialFilterControls {
    filterList: IFilterList
    price: IPrice
    activeStatus: IFilterOption
    sortList: ISortItem[]
}

/** Rebuilds the chips and sidebar from the restored filter, so the controls match the grid. */
export const buildInitialFilterControls = (
    restoredFilter: IGetNftList,
    statusList: IFilterOption[],
    sortList: ISortItem[],
    t: Translate
): IInitialFilterControls => {
    const status = statusList.find((item) => item.key === restoredFilter?.status) || statusList[0]
    const sortKey = sortKeyOf(restoredFilter)
    const sortItem = sortList.find((item) => item.key === sortKey) || sortList[0]
    const price: IPrice = { min: restoredFilter?.min_price || '', max: restoredFilter?.max_price || '' }

    const filterList = buildDefaultFilterList(statusList, sortList)
    filterList.STATUS_GROUP = { mainKey: 'STATUS_GROUP', subKey: status.key, text: status.name }
    filterList.SORT = { mainKey: 'SORT', subKey: sortItem.key, text: sortItem.name }
    filterList.PRICE = {
        ...filterList.PRICE,
        price,
        currency: restoredFilter?.currency || filterList.PRICE.currency,
        text: formatPriceLabel(price, restoredFilter?.currency, t)
    }
    filterList.ATTRIBUTES = {
        ...filterList.ATTRIBUTES,
        value: new Map(
            (restoredFilter?.attributes || []).map((entry) => {
                const { mainKey, subKey } = parseAttributeEntry(entry)
                return [entry, { mainKey, subKey, text: subKey }]
            })
        )
    }

    return {
        filterList,
        price,
        activeStatus: status,
        sortList: sortList.map((item) => ({ ...item, checked: item.key === sortItem.key }))
    }
}

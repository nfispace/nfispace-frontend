import useTranslation from 'next-translate/useTranslation'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'

import { ISortItem } from '@components/profile/SidebarFilter'
import { IGetNftList, useNftList } from '@hooks/swr-api/nftApi'
import { IsEmpty } from '@utils/IsEmpty'

import {
    IFilterOption,
    IProfileNftFilter,
    IProfileNftQuery,
    TProfileNftOrderBy,
    TProfileNftSort,
    buildEventTypeList,
    buildNftListParams,
    buildProfileNftQuery,
    buildSortList,
    checkSortItem,
    resolveSortIndex,
    resolveSortName,
    sortNameToParams
} from './profileNftListOptions'

type TCursorMap = Record<number, string>

interface IUseProfileNftListProps {
    address: string
    page?: number
    eventType?: string
    searchText?: string
    sort?: TProfileNftSort
    orderBy?: TProfileNftOrderBy
}

const SEARCH_DEBOUNCE_MS = 1000

const readStoredCursorMap = (key: string): TCursorMap => {
    try {
        const stored = sessionStorage.getItem(key)
        return stored ? (JSON.parse(stored) as TCursorMap) : {}
    } catch {
        // sessionStorage can throw outright (blocked storage, private mode)
        return {}
    }
}

/**
 * Filter, sort, search and cursor paging for the profile's NFT grid, kept in sync with the URL.
 */
const useProfileNftList = ({ address, page, eventType, searchText, sort, orderBy }: IUseProfileNftListProps) => {
    const router = useRouter()
    const { t } = useTranslation()
    const searchTimeout = useRef<NodeJS.Timeout>()

    const eventTypeList = buildEventTypeList(t)
    const defaultSortList = buildSortList(t)

    const [filter, setFilter] = useState<IProfileNftFilter>({
        eventType: eventType ? eventType : eventTypeList[0].key,
        sortBy: resolveSortName(defaultSortList, sort, orderBy),
        page: page ? page : 1,
        name: searchText ? searchText : ''
    })
    const [isSearch, setIsSearch] = useState(false)

    // Seeded from the URL rather than the list's shipped default: the filter-change effect
    // below skips the mount, so a deep link like ?sort=asc&order_by=price would otherwise
    // sort the grid by price while the mobile sort sheet still ticks "recently received".
    const [sortList, setSortList] = useState<ISortItem[]>(() => checkSortItem(defaultSortList, resolveSortIndex(sort, orderBy)))

    // /nft/list pages by cursor, so ?page=4 alone cannot bring the reader back to page 4:
    // the cursor that produced it has to come back too. The cursors live in sessionStorage
    // keyed by the filters they belong to, so Back lands on the page that was left and
    // Previous still works without carrying long cursors in the URL. A link opened in another
    // tab has no cursors to restore and falls back to page 1.
    const pageStateKey = `nfi:profile-collection:${address?.toLowerCase()}:${eventType}:${searchText}:${sort}:${orderBy}`

    const initialPageState = useRef<{ page: number; cursorMap: TCursorMap }>()
    if (!initialPageState.current) {
        const storedCursorMap = readStoredCursorMap(pageStateKey)
        const restorablePage = page > 1 && storedCursorMap?.[page] ? page : 1
        initialPageState.current = { page: restorablePage, cursorMap: storedCursorMap }
    }

    const [cursorMap, setCursorMap] = useState<TCursorMap>(initialPageState.current.cursorMap)
    const [currentPage, setCurrentPage] = useState<number>(initialPageState.current.page)

    const [fetchParams, setFetchParams] = useState<IGetNftList>(
        buildNftListParams(address, {
            name: searchText,
            status: eventType,
            sort,
            orderBy,
            cursor: initialPageState.current.cursorMap?.[initialPageState.current.page]
        })
    )

    const resetCursorState = () => {
        setCursorMap({})
        setCurrentPage(1)
    }

    // Resets paging when the reader changes a filter, and only then: a re-mount or a re-run
    // would throw away the page restored above. Comparing against the last applied key makes
    // that explicit instead of trusting a dependency array to fire exactly once per change.
    // `page` is deliberately not part of the key: paging is driven by changePage, and reacting
    // to it here would undo every page change the moment the router picked up the new query.
    const appliedFilterKey = useRef(pageStateKey)
    useEffect(() => {
        if (appliedFilterKey.current === pageStateKey) return
        appliedFilterKey.current = pageStateKey

        const nextFetchParams = buildNftListParams(address, { name: searchText, status: eventType, sort, orderBy })
        // The filter handlers already reset paging and set fetchParams before the router
        // updates these props; resetting again would wipe the page-2 cursor the cached
        // response has since stored. Only an external URL change (Back) needs the reset.
        if (JSON.stringify(fetchParams) === JSON.stringify(nextFetchParams)) return

        resetCursorState()
        setFetchParams(nextFetchParams)
        setFilter({
            ...filter,
            eventType,
            page: 1,
            name: searchText,
            sortBy: resolveSortName(defaultSortList, sort, orderBy)
        })
        // keep the mobile sort sheet's checked row in sync
        if (sort && orderBy) {
            setSortList((prev) => checkSortItem(prev, resolveSortIndex(sort, orderBy)))
        }
    }, [pageStateKey])

    const { data, isLoading, mutate } = useNftList(fetchParams)

    useEffect(() => {
        if (!data?.pagination) return
        // The presence of next_cursor is the "another page exists" signal, so it is stored
        // unconditionally. The response total is not used: a cursor-paged bar cannot jump to
        // a last page anyway, so Pagination stays in its total-unknown mode.
        const { next_cursor } = data.pagination
        if (next_cursor) {
            const nextPage = currentPage + 1
            setCursorMap((prev) => ({ ...prev, [nextPage]: next_cursor }))
        }
    }, [data])

    // Keeps the cursors reachable after this tab unmounts, so Back from an NFT returns to the same page.
    useEffect(() => {
        try {
            sessionStorage.setItem(pageStateKey, JSON.stringify(cursorMap))
        } catch {
            // Storage blocked or full: paging still works, only the restore is lost
        }
    }, [pageStateKey, cursorMap])

    const applyQuery = (query: IProfileNftQuery, cursor?: string) => {
        const newUrl = new URL(window.location.href)
        Object.entries(query).forEach(([key, value]) => {
            if (value !== null && value !== undefined) {
                newUrl.searchParams.set(key, value)
            } else {
                newUrl.searchParams.delete(key)
            }
        })

        // Must go through the router, not window.history: Next's popstate handler ignores
        // entries without its state marker, so coming back to one would change the URL but
        // leave the previous page mounted. replace also keeps filtering and paging on a single
        // history entry, so Back leaves the profile instead of walking every filter tried.
        router.replace(newUrl.pathname + newUrl.search, undefined, { shallow: true, scroll: false })

        setFetchParams(
            buildNftListParams(address, {
                name: query?.name,
                status: query?.status,
                sort: query?.sort as TProfileNftSort,
                orderBy: query?.order_by as TProfileNftOrderBy,
                cursor
            })
        )
    }

    const changeEventType = (type: IFilterOption) => {
        if (IsEmpty(type)) return
        resetCursorState()
        setFilter((prev) => ({ ...prev, eventType: type?.key }))
        const { sort, orderBy } = sortNameToParams(t, filter?.sortBy)
        applyQuery(buildProfileNftQuery(type.key, filter?.name, sort, orderBy))
    }

    const changePage = (nextPage: number) => {
        if (!nextPage) return
        setCurrentPage(nextPage)
        const { sort, orderBy } = sortNameToParams(t, filter?.sortBy)
        applyQuery(buildProfileNftQuery(filter?.eventType, filter?.name, sort, orderBy, nextPage), cursorMap[nextPage])
    }

    /** Desktop sort dropdown. */
    const changeSort = (sortBy: IFilterOption) => {
        if (IsEmpty(sortBy)) return
        resetCursorState()
        setFilter({ ...filter, sortBy: sortBy.name })
        setSortList((prev) => prev.map((item) => ({ ...item, checked: item.key === sortBy.key ? !item.checked : false })))
        const { sort, orderBy } = sortNameToParams(t, sortBy.name)
        applyQuery(buildProfileNftQuery(filter?.eventType, filter?.name, sort, orderBy))
    }

    /** Sort applied from the mobile/tablet filter drawer. */
    const changeSortFromSidebar = (sortBy: IFilterOption) => {
        if (IsEmpty(sortBy)) return
        resetCursorState()
        setFilter((prev) => ({ ...prev, sortBy: sortBy.name }))
        const { sort, orderBy } = sortNameToParams(t, sortBy.name)
        // The drawer applies the event type first in the same click, and that has already
        // written the new status to the URL while `filter` still holds the old one.
        const currentStatus = new URLSearchParams(window.location.search).get('status') || filter?.eventType
        applyQuery(buildProfileNftQuery(currentStatus, filter?.name, sort, orderBy))
    }

    const search = (searchValue: string) => {
        setIsSearch(true)
        clearTimeout(searchTimeout.current)
        searchTimeout.current = setTimeout(() => {
            resetCursorState()
            setFilter((f) => ({ ...f, name: searchValue }))
            const { sort, orderBy } = sortNameToParams(t, filter?.sortBy)
            applyQuery(buildProfileNftQuery(filter?.eventType, searchValue, sort, orderBy))
        }, SEARCH_DEBOUNCE_MS)
    }

    return {
        data,
        isLoading,
        refresh: () => mutate(data),
        filter,
        isSearch,
        eventTypeList,
        sortList,
        setSortList,
        currentPage,
        changeEventType,
        changePage,
        changeSort,
        changeSortFromSidebar,
        search
    }
}

export default useProfileNftList

import { useRouter } from 'next/router'
import { useCallback, useEffect, useMemo, useState } from 'react'

import { nftCountFilters, useNftCount, useNftList, type IGetNftList } from '@hooks/swr-api/nftApi'

import {
    buildDefaultFilter,
    filterToQuery,
    pageStateKey,
    readFilterFromQuery,
    readStoredCursorMap,
    writeStoredCursorMap,
    type TCursorMap
} from './collectionItemsFilter.utils'

const SWR_OPTIONS = { revalidateOnReconnect: false }

interface IInitialQueryState {
    filter: IGetNftList
    page: number
    cursorMap: TCursorMap
}

const readInitialQueryState = (query: ReturnType<typeof useRouter>['query'], defaultFilter: IGetNftList): IInitialQueryState => {
    const restoredFilter: IGetNftList = { ...defaultFilter, ...readFilterFromQuery(query) }
    const storedCursorMap = readStoredCursorMap(pageStateKey(restoredFilter))
    const queryPage = Number(query?.page || 1)
    const page = queryPage > 1 && storedCursorMap?.[queryPage] ? queryPage : 1

    return {
        filter: { ...restoredFilter, cursor: page > 1 ? storedCursorMap[page] : undefined },
        page,
        cursorMap: page > 1 ? storedCursorMap : {}
    }
}

/**
 * Owns the collection items request: the filter, cursor pagination, the URL mirror of both,
 * and the list and count SWR calls.
 */
export const useCollectionItemsQuery = (contractAddress?: string) => {
    const router = useRouter()
    const defaultFilter = useMemo(() => buildDefaultFilter(contractAddress), [contractAddress])

    const [initial] = useState(() => readInitialQueryState(router?.query, defaultFilter))
    const [filter, setFilter] = useState<IGetNftList>(initial.filter)
    const [currentPage, setCurrentPage] = useState<number>(initial.page)
    const [cursorMap, setCursorMap] = useState<TCursorMap>(initial.cursorMap)

    const { data: nftData, isLoading, error: nftError, mutate: nftTrigger } = useNftList(filter, SWR_OPTIONS)

    // The count is keyed on the filters without paging, so one response serves every page.
    // It can take seconds on large collections, so the grid never waits for it.
    const { data: nftCountData, mutate: countTrigger } = useNftCount(nftCountFilters(filter), SWR_OPTIONS)

    const currentPageStateKey = pageStateKey(filter)

    useEffect(() => {
        writeStoredCursorMap(currentPageStateKey, cursorMap)
    }, [currentPageStateKey, cursorMap])

    useEffect(() => {
        // next_cursor is present exactly when another page exists
        const nextCursor = nftData?.pagination?.next_cursor
        if (nextCursor) {
            setCursorMap((prev) => ({ ...prev, [currentPage + 1]: nextCursor }))
        }
    }, [nftData, currentPage])

    // Mirror the filter and page into the URL. This goes through the router (a raw
    // history.pushState is ignored by Next's popstate handler), and uses replace so Back
    // leaves the collection instead of stepping through every filter the reader tried.
    useEffect(() => {
        if (typeof window === 'undefined') return

        const url = new URL(window.location.href)
        Object.entries(filterToQuery(filter, defaultFilter)).forEach(([key, value]) => {
            if (value) url.searchParams.set(key, value)
            else url.searchParams.delete(key)
        })
        if (currentPage > 1) url.searchParams.set('page', String(currentPage))
        else url.searchParams.delete('page')

        const next = url.pathname + url.search
        if (next === window.location.pathname + window.location.search) return

        router.replace(next, undefined, { shallow: true, scroll: false })
    }, [filter, currentPage])

    /** Replaces the filter and goes back to the first page. */
    const changeFilter = useCallback((update: (prev: IGetNftList) => IGetNftList) => {
        setCurrentPage(1)
        setCursorMap({})
        setFilter((prev) => ({ ...update(prev), cursor: undefined }))
    }, [])

    const goToPage = (page: number) => {
        setCurrentPage(page)
        setFilter((f) => ({ ...f, cursor: cursorMap[page] }))
    }

    return {
        filter,
        defaultFilter,
        initialFilter: initial.filter,
        currentPage,
        goToPage,
        changeFilter,
        nftData,
        nftError,
        isLoading,
        nftTrigger,
        countTrigger,
        total: nftCountData?.total
    }
}

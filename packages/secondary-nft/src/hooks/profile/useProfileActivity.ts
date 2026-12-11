import useTranslation from 'next-translate/useTranslation'
import { useRouter } from 'next/router'
import { useRef, useState } from 'react'

import { IGetNftActivityList, useActivityList } from '@hooks/swr-api/activityApi'
import { IsEmpty } from '@utils/IsEmpty'

export const PROFILE_ACTIVITY_PAGE_SIZE = 10

const SEARCH_DEBOUNCE_MS = 1000

type TEventName = IGetNftActivityList['event_name']

interface IActivityFilter {
    eventType: TEventName
    name: string
    page: number
}

interface IActivityQuery {
    tab: 'activity'
    page?: number
    status?: TEventName
    name?: string
}

interface IUseProfileActivityProps {
    address: string
    page: number
    eventType: string
    searchText: string
}

const buildActivityQuery = (options: { page?: number; eventType?: string; searchText?: string }): IActivityQuery => ({
    tab: 'activity',
    page: options.page || undefined,
    status: (options.eventType as TEventName) || undefined,
    name: options.searchText || undefined
})

/**
 * Activity table data for a wallet, with event type, search and page kept in the URL.
 */
const useProfileActivity = ({ address, page, eventType, searchText }: IUseProfileActivityProps) => {
    const { t } = useTranslation()
    const router = useRouter()
    const searchTimeout = useRef<NodeJS.Timeout>()

    const eventTypeList = [
        { key: 'all', name: t('secondary:FILTER_ALL') },
        { key: 'mint', name: t('secondary:COMMON_MINT') },
        { key: 'list', name: t('secondary:FILTER_LISTED') },
        { key: 'offers', name: t('secondary:FILTER_OFFERS') },
        { key: 'transfer', name: t('secondary:FILTER_TRANSFER') },
        { key: 'sold', name: t('secondary:FILTER_SOLD') },
        { key: 'cancel', name: t('secondary:COMMON_CANCEL') }
    ]

    const buildFetchParams = (options: { page: number; event_name: TEventName; name: string }): IGetNftActivityList => ({
        wallet_address: address?.toLowerCase(),
        event_name: options.event_name,
        limit: PROFILE_ACTIVITY_PAGE_SIZE,
        page: options.page,
        name: options.name
    })

    const [fetchParams, setFetchParams] = useState<IGetNftActivityList>(
        buildFetchParams({ page, name: searchText, event_name: eventType as TEventName })
    )
    const { data, isLoading } = useActivityList(fetchParams)

    const [filter, setFilter] = useState<IActivityFilter>({
        eventType: eventType as TEventName,
        page,
        name: searchText
    })

    const applyQuery = (query: IActivityQuery) => {
        const newUrl = new URL(window.location.href)
        Object.entries(query).forEach(([key, value]) => {
            if (value !== null && value !== undefined) {
                newUrl.searchParams.set(key, String(value))
            } else {
                newUrl.searchParams.delete(key)
            }
        })
        // Through the router rather than window.history: Next ignores raw pushState entries
        // on popstate, which would break Back out of this tab.
        router.replace(newUrl.pathname + newUrl.search, undefined, { shallow: true, scroll: false })
        setFetchParams(buildFetchParams({ page: query?.page, name: query?.name, event_name: query?.status }))
    }

    const changeEventType = (type: { key: string; name: string }) => {
        if (IsEmpty(type)) return
        setFilter({ ...filter, eventType: type.key as TEventName, page: 1 })
        applyQuery(buildActivityQuery({ page: 1, eventType: type.key, searchText: filter?.name }))
    }

    const changePage = (nextPage: number) => {
        if (!nextPage) return
        setFilter({ ...filter, page: nextPage })
        applyQuery(buildActivityQuery({ page: nextPage, eventType: filter?.eventType, searchText: filter?.name }))
    }

    const search = (searchValue: string) => {
        clearTimeout(searchTimeout.current)
        searchTimeout.current = setTimeout(() => {
            setFilter((f) => ({ ...f, name: searchValue, page: 1 }))
            applyQuery(buildActivityQuery({ page: 1, eventType: filter?.eventType, searchText: searchValue }))
        }, SEARCH_DEBOUNCE_MS)
    }

    return { data, isLoading, filter, eventTypeList, changeEventType, changePage, search }
}

export default useProfileActivity

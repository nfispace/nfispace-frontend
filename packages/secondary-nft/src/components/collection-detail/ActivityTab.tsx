import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useMemo, useRef, useState } from 'react'

import { CollectionServiceCollection } from '@services/secondary/data-contracts'
import { IGetNftActivityList, useActivityList } from '@hooks/swr-api/activityApi'
import useEstimateMultiCurrency from '@hooks/useEstimateMultiCurrency'

import { activityTableHeader, buildActivityRow } from './activity/activityTableRow'
import { type IFilterList, type IFilterOption } from './types'

const MainTable = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainTable/MainTable'))
const SidebarFilter = dynamic(() => import('@components/collection-detail/SidebarFilter'))
const CollectionFilter = dynamic(() => import('@components/collection-detail/CollectionFilter'))

const LIMIT_PAGE_ITEMS = 10

interface IActivityTab {
    metaData: CollectionServiceCollection
}

const ActivityTab = ({ metaData }: IActivityTab) => {
    const { t } = useTranslation()
    const { convertCurrencyToUSD } = useEstimateMultiCurrency()
    const firstRender = useRef(true)

    const STATUS_LIST: IFilterOption[] = [
        // The backend accepts: all | expired | mint | list | offers | transfer | sold | cancel
        { key: 'all', name: t('secondary:FILTER_ALL') },
        { key: 'mint', name: t('secondary:COMMON_MINT') },
        { key: 'list', name: t('secondary:FILTER_LISTED') },
        { key: 'offers', name: t('secondary:FILTER_OFFERS') },
        { key: 'transfer', name: t('secondary:FILTER_TRANSFER') },
        { key: 'sold', name: t('secondary:FILTER_SOLD') }
    ]

    const [showFilter, setShowFilter] = useState<boolean>(false)
    const [activeStatus, setActiveStatus] = useState<IFilterOption>(STATUS_LIST[0])

    const defaultFilter: IGetNftActivityList = {
        contract_address: metaData?.address?.toLowerCase(),
        event_name: 'all',
        limit: LIMIT_PAGE_ITEMS,
        page: 1
    }
    const defaultFilterList: IFilterList = {
        STATUS_GROUP: {
            mainKey: 'STATUS_GROUP',
            subKey: STATUS_LIST[0]?.key,
            text: `${STATUS_LIST[0]?.name}`
        }
    }

    const [filter, setFilter] = useState<IGetNftActivityList>(defaultFilter)
    const [filterList, setFilterList] = useState<IFilterList>(defaultFilterList)

    const {
        data: nftActivityData,
        isLoading: nftActivityMutating,
        error: nftActivityError
    } = useActivityList(filter, { revalidateOnReconnect: false })

    const nftActivityItems = useMemo(() => {
        return nftActivityData?.activities?.map((item) => buildActivityRow(item, t, convertCurrencyToUSD))
    }, [nftActivityData])

    const onClickApply = () => {
        setFilter((f) => ({
            ...f,
            event_name: filterList.STATUS_GROUP.subKey as IGetNftActivityList['event_name'],
            page: 1
        }))
    }

    const handleClearFilter = () => {
        setFilterList(defaultFilterList)
        setFilter((p) => {
            return { ...defaultFilter, name: p?.name || undefined }
        })
        setActiveStatus(STATUS_LIST[0])
    }

    return (
        <div className='flex w-full flex-col items-center justify-center'>
            <CollectionFilter
                active={showFilter}
                defaultFilter={defaultFilter}
                filter={filter}
                onClickFilter={() => setShowFilter(!showFilter)}
                onSearch={(str) => {
                    if (firstRender?.current) {
                        firstRender.current = false
                        return
                    }
                    setFilter((f) => ({ ...f, name: str, page: 1 }))
                }}
                wordings={{
                    clearAll: t('secondary:COMMON_CLEAR_ALL')
                }}
            />
            <div className={`gap-spacing-xl mobile:grid-cols-2 tablet:grid-cols-3 grid w-full grid-flow-row grid-cols-5 py-6`}>
                {showFilter && (
                    <SidebarFilter
                        activeStatus={activeStatus}
                        filterList={filterList}
                        onActiveStatus={setActiveStatus}
                        onApply={onClickApply}
                        onChange={(list, isDrawer) => {
                            if (isDrawer) {
                                setFilterList(list)
                            } else {
                                setFilter((f) => {
                                    return {
                                        ...f,
                                        event_name: list['STATUS_GROUP'].subKey as IGetNftActivityList['event_name'],
                                        page: 1
                                    }
                                })
                            }
                        }}
                        onClearFilter={handleClearFilter}
                        onCloseFilter={() => setShowFilter(false)}
                        showApply={false}
                        showClearAll={false}
                        statusList={STATUS_LIST}
                        visible={showFilter}
                        wordings={{
                            status: t('secondary:FILTER_EVENT_TYPE'),
                            price: t('secondary:COMMON_PRICE'),
                            to: t('secondary:FILTER_TO'),
                            attribute: t('secondary:FILTER_ATTRIBUTE'),
                            clearAll: t('secondary:COMMON_CLEAR_ALL'),
                            searchAttribute: t('secondary:SEARCH_PLACEHOLDER_ATTRIBUTE'),
                            nodata: t('secondary:FILTER_NO_DATA'),
                            apply: t('secondary:FILTER_APPLY')
                        }}
                    />
                )}
                <div
                    className={`${
                        showFilter ? 'col-span-4' : 'col-span-full'
                    } flex w-full transition-all duration-300 ease-in-out`}
                >
                    <div className='rounded-radius-xl border-colors-border-primary flex w-full border p-6'>
                        <MainTable
                            borderHeaders={false}
                            centerPagination
                            containerClassName='w-full text-colors-text-primary'
                            currentPage={filter?.page || 1}
                            data={nftActivityItems}
                            error={nftActivityError}
                            hasNextPage={nftActivityData?.pagination?.hasNextPage}
                            header={activityTableHeader(t)}
                            headerClassName='pr-spacing-5xl'
                            hideEdgeButtons
                            itemPerPage={LIMIT_PAGE_ITEMS}
                            loading={nftActivityMutating}
                            numberRow={LIMIT_PAGE_ITEMS}
                            onPaginate={(page) => {
                                setFilter((f) => ({ ...f, page: page }))
                            }}
                            rowHeaderClassName='border-b border-colors-text-primary border-opacity-10'
                            skeletonClassName={'flex flex-row gap-6 p-4 h-12'}
                            skeletonRowClassName={'flex gap-spacing-3xl p-spacing-xl'}
                            tableName='activity-table'
                            tdClassName='p-0 pt-spacing-xl pr-spacing-5xl'
                            tdItemClass='max-h-12 min-h-12'
                            wordings={{ noData: t('secondary:COMMON_NO_ACTIVITY_YET') }}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ActivityTab

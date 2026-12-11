import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useState } from 'react'

import ActivityTable from '@components/profile/activity/ActivityTable'
import useProfileActivity from '@hooks/profile/useProfileActivity'

const ActivityFilter = dynamic(() => import('@components/profile/ActivityFilter'))
const SidebarFilter = dynamic(() => import('@components/profile/SidebarFilter'))

export interface IActivityTabProps {
    page?: number
    address: string
    eventType?: string
    searchText?: string
    ownerAddress?: string
}

const ActivityTab = (props: IActivityTabProps) => {
    const { address, page = 1, eventType = 'all', searchText = '', ownerAddress } = props
    const { t } = useTranslation()
    const [showFilter, setShowFilter] = useState<boolean>(false)
    const { data, isLoading, filter, eventTypeList, changeEventType, changePage, search } = useProfileActivity({
        address,
        page,
        eventType,
        searchText
    })

    return (
        <div className='flex w-full flex-col items-center justify-center'>
            <ActivityFilter
                active={showFilter}
                defaultSearch={filter?.name}
                onClickFilter={() => setShowFilter(!showFilter)}
                onSearch={search}
                wordings={{ placeholderSearch: t('secondary:SEARCH_PLACEHOLDER_NFT') }}
            />
            <div className='gap-spacing-xl flex w-full flex-row py-6'>
                <SidebarFilter
                    activeEventType={filter.eventType}
                    contianerClassName='max-w-[210px] min-w-[210px]'
                    eventTypeList={eventTypeList}
                    onChangeEventType={changeEventType}
                    onCloseFilter={() => setShowFilter(false)}
                    visible={showFilter}
                    wordings={{
                        eventType: t('secondary:FILTER_EVENT_TYPE'),
                        sort: t('secondary:COMMON_SORT')
                    }}
                />
                <div
                    className={`${
                        showFilter ? `w-[calc(100%-226px)]` : `w-full`
                    } no-scrollbar rounded-radius-2xl p-spacing-3xl bg-colors-background-primary border-colors-border-primary relative border`}
                >
                    <ActivityTable
                        activities={data?.activities}
                        currentPage={filter?.page}
                        hasNextPage={data?.pagination?.hasNextPage}
                        loading={isLoading}
                        onPaginate={changePage}
                        ownerAddress={ownerAddress}
                    />
                </div>
            </div>
        </div>
    )
}

export default ActivityTab

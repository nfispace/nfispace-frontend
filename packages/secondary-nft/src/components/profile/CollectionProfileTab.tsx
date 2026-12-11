import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useState } from 'react'

import ProfileNftCard from '@components/profile/collection/ProfileNftCard'
import ProfileNftFlowModals from '@components/profile/collection/modals/ProfileNftFlowModals'
import { PROFILE_NFT_PAGE_SIZE } from '@hooks/profile/profileNftListOptions'
import useProfileNftActions from '@hooks/profile/useProfileNftActions'
import useProfileNftList from '@hooks/profile/useProfileNftList'

const CollectionFilter = dynamic(() => import('@components/profile/CollectionFilter'))
const SidebarFilter = dynamic(() => import('@components/profile/SidebarFilter'))
const Pagination = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Pagination/Pagination'))
const NFTCardSkeleton = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/organisms/NFTCardSkeleton/NFTCardSkeleton')
)
const NoDataContainer = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/molecules/NoDataContainer/NoDataContainer')
)

export type TNFTDetailOwner = {
    collectionName?: string
    name: string
    src: string
    srcType?: 'IMAGE' | 'VIDEO' | 'IDENTICON'
    isVerify?: boolean
    ownedTotal?: number
}

export interface ICollectionProfileTabProps {
    address: string
    isOwner: boolean
    page?: number
    eventType?: string
    searchText?: string
    sort?: 'desc' | 'asc'
    orderBy?: 'created_at' | 'price' | 'best_offer' | 'received'
}

const SKELETON_COUNT = 5

const CollectionProfileTab = (props: ICollectionProfileTabProps) => {
    const { address, isOwner } = props
    const { t } = useTranslation()
    const [showFilter, setShowFilter] = useState<boolean>(false)

    const nftList = useProfileNftList(props)
    const { data, isLoading, filter, sortList, currentPage } = nftList
    const actions = useProfileNftActions()

    const nfts = data?.nfts

    return (
        <>
            <div className='flex w-full flex-col items-center justify-center'>
                <CollectionFilter
                    active={showFilter}
                    defaultSearch={filter?.name}
                    onChangeDropdown={nftList.changeSort}
                    onClickFilter={() => setShowFilter(!showFilter)}
                    onSearch={nftList.search}
                    sort={filter?.sortBy}
                    sortList={sortList}
                    wordings={{
                        sort: t('secondary:COMMON_SORT'),
                        filter: t('secondary:COMMON_FILTER'),
                        placeHolderSearch: t('secondary:SEARCH_PLACEHOLDER_NFT'),
                        recentlyList: t('secondary:SORT_RECENTLY_LISTED'),
                        lowToHigh: t('secondary:SORT_LOW_HIGH'),
                        highToLow: t('secondary:SORT_HIGH_LOW'),
                        bestOffer: t('secondary:SORT_BEST_OFFER')
                    }}
                />
                <div className='gap-spacing-xl mobile:grid-cols-2 tablet:grid-cols-4 mobile:pb-6 grid w-full grid-flow-row grid-cols-5 py-8'>
                    <SidebarFilter
                        activeEventType={filter.eventType}
                        eventTypeList={nftList.eventTypeList}
                        onChangeEventType={nftList.changeEventType}
                        onChangeSortBy={nftList.changeSortFromSidebar}
                        onCloseFilter={() => setShowFilter(false)}
                        sortItem={sortList}
                        updateSortItem={nftList.setSortList}
                        visible={showFilter}
                        wordings={{
                            eventType: t('secondary:FILTER_EVENT_TYPE'),
                            sort: t('secondary:COMMON_SORT')
                        }}
                    />
                    <div
                        className={`mobile:min-h-[74px] tablet:min-h-[74px] desktop:min-h-[244px] gap-spacing-xl mobile:grid-cols-2 grid h-max w-full transition-all duration-300 ease-in-out ${
                            showFilter ? 'col-span-4 grid-cols-4' : 'tablet:grid-cols-4 col-span-5 grid-cols-5'
                        }`}
                    >
                        {!isLoading
                            ? nfts?.map((detail, i) => (
                                  <ProfileNftCard
                                      address={address}
                                      detail={detail}
                                      index={i}
                                      isOwner={isOwner}
                                      key={`nft-card-${detail?.id}-${detail?.name}`}
                                      onClick={() => actions.openCardAction(isOwner, detail)}
                                      onTransfer={() => actions.openTransfer(detail)}
                                  />
                              ))
                            : Array.from(Array(SKELETON_COUNT)).map((_, i) => <NFTCardSkeleton key={'nft-card-skeleton-' + i} />)}
                        {!isLoading && nfts?.length < 1 && (
                            <div className={`mobile:col-span-2 ${showFilter ? 'col-span-4' : 'tablet:col-span-4 col-span-5'}`}>
                                <NoDataContainer
                                    height='h-full'
                                    wordings={{
                                        noData: nftList.isSearch
                                            ? t('secondary:SEARCH_NOT_FOUND')
                                            : t('secondary:COMMON_NO_COLLECTION_YET')
                                    }}
                                />
                            </div>
                        )}
                    </div>
                </div>
                {/* Shown on an empty page too once past page one: the bar is the only way back
                    from an empty page (a stale cursor, or rows that left the result between requests). */}
                {!isLoading && (nfts?.length > 0 || currentPage > 1) && (
                    <Pagination
                        hasNextPage={!!data?.pagination?.next_cursor}
                        hideEdgeButtons
                        onPageChange={nftList.changePage}
                        page={currentPage}
                        pageSize={PROFILE_NFT_PAGE_SIZE}
                    />
                )}
            </div>

            <ProfileNftFlowModals actions={actions} onDone={nftList.refresh} />
        </>
    )
}

export default CollectionProfileTab

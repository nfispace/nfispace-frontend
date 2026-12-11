import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import { type INFTCardProps } from '@marketplace/secondary-nft-uikit/src/components/organisms/NFTCard/NFTCard'

import { type NftServiceNftResponse } from '@services/secondary/data-contracts'
import { ITEMS_PAGE_SIZE } from '@hooks/collection-detail/collectionItemsFilter.utils'

import CollectionNftCard from './CollectionNftCard'

const NoDataContainer = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/molecules/NoDataContainer/NoDataContainer')
)
const NFTCardSkeletonCard = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/NFTCardSkeleton/NFTCardSkeleton')
)

interface IItemsGrid {
    nfts?: NftServiceNftResponse[]
    /** True until the first response (or error) arrives, and while a request is in flight. */
    isLoading: boolean
    showFilter: boolean
    isSearch: boolean
    isOwnedByViewer: (nft: NftServiceNftResponse) => boolean
    isSweepSelected: (nft: NftServiceNftResponse) => boolean
    onClickCard: (detail: INFTCardProps['detail']) => void
}

const ItemsGrid = ({ nfts, isLoading, showFilter, isSearch, isOwnedByViewer, isSweepSelected, onClickCard }: IItemsGrid) => {
    const { t } = useTranslation()

    const gridClasses = `mobile:grid-cols-2 tablet:grid-cols-4 grid ${
        showFilter ? 'desktop:grid-cols-4 fhdDesktop:grid-cols-5' : 'desktop:grid-cols-5 fhdDesktop:grid-cols-6'
    }`

    const renderContent = () => {
        if (isLoading) {
            return Array.from(Array(ITEMS_PAGE_SIZE)).map((_, i) => <NFTCardSkeletonCard key={'nft-card-skeleton-' + i} />)
        }

        if (nfts?.length > 0) {
            return nfts.map((item, i) => (
                <div key={`collection-nft-card${i}`}>
                    <CollectionNftCard
                        isOwner={isOwnedByViewer(item)}
                        isSelected={isSweepSelected(item)}
                        item={item}
                        onClick={onClickCard}
                    />
                </div>
            ))
        }

        return (
            <div className={`mobile:col-span-2 ${showFilter ? 'col-span-4' : 'tablet:col-span-4 col-span-5'}`}>
                <NoDataContainer
                    wordings={{ noData: isSearch ? t('secondary:SEARCH_NOT_FOUND') : t('secondary:COMMON_NO_ITEM_YET') }}
                />
            </div>
        )
    }

    return <div className={`gap-spacing-xl w-full transition-all duration-300 ease-in-out ${gridClasses}`}>{renderContent()}</div>
}

export default ItemsGrid

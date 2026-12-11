import isEqual from 'lodash/isEqual'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useEffect, useMemo, useRef, useState } from 'react'

import { IDropdownItem } from '@marketplace/secondary-nft-uikit/src/components/molecules/Dropdown/Dropdown'

import { IGetNftList } from '@hooks/swr-api/nftApi'

import { type IFilterList } from './types'

const FilterButton = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/FilterButton/FilterButton'))
const Input = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Input/Input'))
const Dropdown = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Dropdown/Dropdown'))
const TagButton = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/TagButton/TagButton'), {
    ssr: false
})

interface ICollectionFilter {
    disabled?: boolean
    active?: boolean
    filterList?: IFilterList
    itemLength?: number
    wordings: {
        clearAll: string
    }
    onClickFilter: () => void
    onClearFilter?: () => void
    onRemoveFilter?: ({ mainKey, subKey }: { mainKey: string; subKey: string }) => void
    onChangeDropdown?: (option: IDropdownItem) => void
    onSearch?: (text: string) => void
    filterCount?: number
    filter: IGetNftList
    defaultFilter: IGetNftList
    /** Seeds the box from the URL on mount. Stable by design -- a live value would
     *  overwrite what the reader is still typing. */
    defaultSearchText?: string
}
const CollectionFilter = (props: ICollectionFilter) => {
    const { t } = useTranslation()
    const {
        disabled,
        itemLength,
        active,
        filterList,
        wordings,
        onClickFilter,
        onClearFilter,
        onRemoveFilter,
        onChangeDropdown,
        onSearch,
        filterCount,
        filter,
        defaultFilter,
        defaultSearchText
    } = props

    // Kept in a ref so clearTimeout can cancel the previous keystroke's pending search
    const searchTimeout = useRef<NodeJS.Timeout>()

    const onChangeSearchInput = (e: string) => {
        clearTimeout(searchTimeout.current)
        searchTimeout.current = setTimeout(() => {
            onSearch?.(e)
        }, 1000)
    }

    useEffect(() => () => clearTimeout(searchTimeout.current), [])

    const shouldRenderClearAll = useMemo(() => {
        const { ATTRIBUTES, PRICE, STATUS_GROUP } = filterList || {}
        return (
            ATTRIBUTES?.value?.size > 0 ||
            PRICE?.price.max ||
            PRICE?.price.min ||
            PRICE?.currency ||
            STATUS_GROUP?.subKey !== 'all'
        )
    }, [filterList])

    // Becomes true the first time the filter leaves its default and stays true
    const [isFilterChange, setIsFilterChange] = useState(false)
    useEffect(() => {
        if (!isFilterChange && !isEqual(filter, defaultFilter)) {
            setIsFilterChange(true)
        }
    }, [filter, defaultFilter, isFilterChange])

    return (
        <div className='flex w-full flex-col items-center justify-start gap-6'>
            <div className='mobile:gap-2 flex w-full items-center justify-start gap-4'>
                <FilterButton
                    disabled={disabled}
                    filterCount={filterCount}
                    onClick={onClickFilter}
                    type={active ? 'active' : 'default'}
                    wordings={{
                        filter: t('secondary:COMMON_FILTER')
                    }}
                />
                <Input
                    defaultValue={defaultSearchText}
                    onChangeValue={onChangeSearchInput}
                    placeholder={t('secondary:SEARCH_PLACEHOLDER_NFT')}
                    type='search'
                />
                <div className='desktop:block hidden'>
                    {typeof onChangeDropdown === 'function' && (
                        <Dropdown
                            arrowSize={14}
                            arrowType='chevron'
                            colorType='primary'
                            defaultValue={filterList['SORT'].text}
                            drawerTitle={t('secondary:COMMON_SORT')}
                            iconColor='#C8C8C8'
                            onChange={onChangeDropdown}
                            optionTextClassName='typo-body3-reg'
                            options={[
                                { key: 'low_to_high', name: t('secondary:SORT_LOW_HIGH') },
                                { key: 'high_to_low', name: t('secondary:SORT_HIGH_LOW') },
                                { key: 'recently_list', name: t('secondary:SORT_RECENTLY_LISTED') },
                                { key: 'best_offer', name: t('secondary:SORT_BEST_OFFER') }
                            ]}
                            valueTextClassName='typo-body2-reg'
                            widthFull={true}
                            withDrawer
                        />
                    )}
                </div>
            </div>

            {typeof onRemoveFilter === 'function' && (
                <div className='flex w-full flex-wrap items-center justify-start gap-4'>
                    {/* Shown whether or not a filter is applied (paging alone changes the filter
                        object), and only once the count has arrived. */}
                    {itemLength !== undefined && itemLength !== null && (
                        <p className='typo-body3-reg text-colors-text-tertiary'>
                            {itemLength} <span>{t('secondary:FILTER_RESULTS')}</span>
                        </p>
                    )}
                    <>
                        {filterList['STATUS_GROUP'].subKey !== 'all' && (
                            <TagButton
                                containerClassName={`tablet:hidden mobile:hidden`}
                                context={filterList['STATUS_GROUP'].text}
                                key={`tag-btn-status_group`}
                                onClose={() => {
                                    onRemoveFilter({
                                        mainKey: filterList['STATUS_GROUP'].mainKey,
                                        subKey: filterList['STATUS_GROUP'].subKey
                                    })
                                }}
                            />
                        )}

                        {(filterList['PRICE']?.price?.max || filterList['PRICE']?.price?.min) && (
                            <TagButton
                                containerClassName={`tablet:hidden mobile:hidden`}
                                context={filterList['PRICE'].text}
                                key={`tag-btn-price`}
                                onClose={() => {
                                    onRemoveFilter({
                                        mainKey: filterList['PRICE'].mainKey,
                                        subKey: filterList['PRICE'].subKey
                                    })
                                }}
                            />
                        )}
                        {isFilterChange && filterList['PRICE'].currency !== undefined && (
                            <TagButton
                                containerClassName={`tablet:hidden mobile:hidden`}
                                context={`Currency: ` + filterList['PRICE'].currency}
                                key={`tag-btn-currency`}
                                onClose={() => {
                                    onRemoveFilter({
                                        mainKey: filterList['PRICE'].mainKey,
                                        subKey: filterList['PRICE'].subKey
                                    })
                                }}
                            />
                        )}
                        {[...filterList['ATTRIBUTES'].value.values()]?.map((el, i) => {
                            return (
                                <TagButton
                                    containerClassName={`tablet:hidden mobile:hidden`}
                                    context={el?.text}
                                    key={`tag-btn-attributes-${i}`}
                                    onClose={() => {
                                        onRemoveFilter({ mainKey: el?.mainKey, subKey: el?.subKey })
                                    }}
                                />
                            )
                        })}
                        {shouldRenderClearAll && (
                            <button
                                className='typo-body3-reg text-colors-text-secondary tablet:hidden mobile:hidden'
                                onClick={onClearFilter}
                            >
                                {wordings?.clearAll}
                            </button>
                        )}
                    </>
                </div>
            )}
        </div>
    )
}

export default CollectionFilter

import useTranslation from 'next-translate/useTranslation'
import { useMemo, useState } from 'react'

import { type IDropdownItem } from '@marketplace/secondary-nft-uikit/src/components/molecules/Dropdown/Dropdown'

import { type ISortItem } from '@components/profile/SidebarFilter'
import { type IGetNftList } from '@hooks/swr-api/nftApi'
import { ScreenSize } from '@hooks/useScreenSizeTailwind'
import { type IFilterList, type IFilterOption, type IPrice } from '@components/collection-detail/types'

import { buildDefaultFilterList, buildInitialFilterControls, formatPriceLabel, mapSort } from './collectionItemsFilter.utils'
import { useAttributeFilterState } from './useAttributeFilterState'
import { useItemsFilterOptions } from './useItemsFilterOptions'

interface IUseCollectionItemsFilterControls {
    initialFilter: IGetNftList
    defaultFilter: IGetNftList
    filter: IGetNftList
    changeFilter: (update: (prev: IGetNftList) => IGetNftList) => void
    screenSize: ScreenSize
    /** Called whenever sidebar filters are applied (Apply or removing a chip). */
    onFiltersApplied?: () => void
}

/**
 * State behind the filter chips, the sidebar and the sort dropdown.
 * `filterList` is what the sidebar is editing; `appliedFilterList` is what the chips show.
 */
export const useCollectionItemsFilterControls = ({
    initialFilter,
    defaultFilter,
    filter,
    changeFilter,
    screenSize,
    onFiltersApplied
}: IUseCollectionItemsFilterControls) => {
    const { t } = useTranslation()
    const { statusList, sortList: sortOptions } = useItemsFilterOptions()
    const defaultFilterList = buildDefaultFilterList(statusList, sortOptions)

    const [initial] = useState(() => buildInitialFilterControls(initialFilter, statusList, sortOptions, t))
    const [filterList, setFilterList] = useState<IFilterList>(initial.filterList)
    const [appliedFilterList, setAppliedFilterList] = useState<IFilterList>(initial.filterList)
    const [price, setPrice] = useState<IPrice>(initial.price)
    const [activeStatus, setActiveStatus] = useState<IFilterOption>(initial.activeStatus)
    const [sortList, setSortList] = useState<ISortItem[]>(initial.sortList)
    const [isSearch, setIsSearch] = useState(false)

    const attributes = useAttributeFilterState(initialFilter?.attributes)

    const setBothFilterLists = (list: IFilterList) => {
        setFilterList(list)
        setAppliedFilterList(list)
    }

    const applyFilterList = (list: IFilterList, appliedPrice: IPrice) => {
        const selectedCurrency = list.PRICE.currency === 'All currency' ? 'All' : list.PRICE.currency
        const applied: Partial<IGetNftList> = {
            ...mapSort(list.SORT.subKey),
            currency: selectedCurrency,
            status: list.STATUS_GROUP.subKey,
            attributes: [...list.ATTRIBUTES.value.values()].map((value) => `${value?.mainKey}.${value?.subKey}`),
            max_price: String(appliedPrice.max) || undefined,
            min_price: String(appliedPrice.min) || undefined
        }
        changeFilter((f) => ({ ...f, ...applied }))
        onFiltersApplied?.()
    }

    const handleApply = () => {
        applyFilterList(filterList, price)

        const cloned = structuredClone(filterList)
        cloned.PRICE.text = formatPriceLabel(price, filterList?.PRICE?.currency, t)
        cloned.PRICE.price = { min: price?.min, max: price?.max }
        setBothFilterLists(cloned)
    }

    const handleClearFilter = () => {
        attributes.uncheckAll()
        setPrice({ max: '', min: '' })
        setActiveStatus(statusList[0])
        setSortList(sortOptions)

        const isDesktop = screenSize !== ScreenSize.Tablet && screenSize !== ScreenSize.Mobile
        if (isDesktop) {
            // On desktop sort lives in the toolbar dropdown, not the sidebar, so clearing keeps it
            changeFilter((p) => ({ ...defaultFilter, name: p?.name, order_by: p?.order_by, sort: p?.sort }))
            const cloned = structuredClone(defaultFilterList)
            cloned.SORT = filterList.SORT
            setBothFilterLists(cloned)
        } else {
            changeFilter((p) => ({ ...defaultFilter, name: p?.name }))
            setBothFilterLists(defaultFilterList)
        }
    }

    const handleRemoveFilter = ({ mainKey, subKey }: { mainKey: string; subKey: string }) => {
        let nextPrice = price
        const cloned = structuredClone(filterList)

        if (mainKey === 'PRICE') {
            nextPrice = { max: '', min: '' }
            setPrice(nextPrice)
            cloned.PRICE = defaultFilterList.PRICE
        } else if (mainKey === 'SORT') {
            cloned.SORT = defaultFilterList.SORT
        } else if (mainKey === 'STATUS_GROUP') {
            cloned.STATUS_GROUP = defaultFilterList.STATUS_GROUP
            setActiveStatus(statusList[0])
        } else {
            cloned.ATTRIBUTES.value.delete(`${mainKey}.${subKey}`)
        }

        setBothFilterLists(cloned)
        attributes.uncheck(mainKey, subKey)
        applyFilterList(cloned, nextPrice)
    }

    /** Sort radio inside the mobile drawer: only staged, applied with the rest on Apply. */
    const handleChangeSort = (newItems: ISortItem[], selectedItem: ISortItem) => {
        setSortList(newItems)
        const cloned = structuredClone(filterList)
        cloned.SORT.subKey = selectedItem?.key
        cloned.SORT.text = selectedItem?.name
        setFilterList(cloned)
    }

    /** Desktop sort dropdown: applied immediately. */
    const handleChangeSortDropdown = (option: IDropdownItem) => {
        changeFilter((f) => ({ ...f, ...mapSort(option?.key) }))

        const cloned = structuredClone(filterList)
        cloned.SORT.subKey = option?.key || sortOptions[0].key
        cloned.SORT.text = option?.name || sortOptions[0].name
        setFilterList(cloned)
    }

    const handleChangeCurrency = (option: IDropdownItem) => {
        setFilterList((p) => ({ ...p, PRICE: { ...p.PRICE, currency: option?.name } }))
    }

    const handleSearch = (text: string) => {
        // The search box reports its value on mount too, including the one restored from the
        // URL. Acting on that would reset the restored page, so an unchanged search is ignored.
        const name = text || undefined
        if (name === filter?.name) return

        setIsSearch(true)
        changeFilter((f) => ({ ...f, name }))
    }

    const appliedFilterCount = useMemo(() => {
        let count = 0
        if (appliedFilterList?.STATUS_GROUP?.subKey !== statusList[0]?.key) count++
        if (appliedFilterList?.SORT?.subKey !== sortOptions[0]?.key) count++
        if (appliedFilterList?.PRICE?.price?.max || appliedFilterList?.PRICE.price?.min) count++
        if (appliedFilterList?.PRICE?.currency !== undefined) count++
        return count + appliedFilterList?.ATTRIBUTES?.value.size
    }, [appliedFilterList])

    return {
        statusList,
        filterList,
        setFilterList,
        appliedFilterList,
        appliedFilterCount,
        price,
        setPrice,
        activeStatus,
        setActiveStatus,
        sortList,
        isSearch,
        attributes,
        handleApply,
        handleClearFilter,
        handleRemoveFilter,
        handleChangeSort,
        handleChangeSortDropdown,
        handleChangeCurrency,
        handleSearch
    }
}

import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useMemo } from 'react'

import { type IAttributeItem } from '@marketplace/secondary-nft-uikit/src/components/molecules/Attribute/Attribute'
import { type IDropdownItem } from '@marketplace/secondary-nft-uikit/src/components/molecules/Dropdown/Dropdown'

import { type ISortItem } from '@components/profile/SidebarFilter'
import { usePriceRangeInput } from '@hooks/collection-detail/usePriceRangeInput'
import { useTotalAttributesLoader } from '@hooks/collection-detail/useTotalAttributesLoader'
import { ScreenSize } from '@hooks/useScreenSizeTailwind'
import { CurrencyApiResponseCurrency } from '@services/secondary/data-contracts'

import AttributeList from './sidebar/AttributeList'
import FilterAccordion, { FilterDivider } from './sidebar/FilterAccordion'
import PriceSection from './sidebar/PriceSection'
import SortSection from './sidebar/SortSection'
import { type IFilterList, type IFilterOption, type IPrice, type TFilterAttributes } from './types'

const Drawer = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Drawer/Drawer'), { ssr: false })
const Button = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Button/Button'))
const ButtonGroup = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/ButtonGroup/ButtonGroup'), {
    ssr: false
})

interface ISidebarFilter {
    visible?: boolean
    disabled?: boolean
    filterAttributes?: TFilterAttributes
    allAttributes?: TFilterAttributes
    statusList: IFilterOption[]
    wordings: {
        status: string
        price: string
        to: string
        attribute: string
        clearAll: string
        searchAttribute: string
        nodata: string
        apply: string
        sort?: string
    }
    activeStatus: IFilterOption
    onActiveStatus: (item: IFilterOption) => void
    onCheckList?: (items: TFilterAttributes, allItems: TFilterAttributes) => void
    onChange?: (keyList: IFilterList, isDrawer?: boolean) => void
    onClearFilter?: () => void
    onCloseFilter?: () => void
    price?: IPrice
    onPriceChange?: (price: IPrice) => void
    onApply?: () => void
    loading?: boolean
    sortItem?: ISortItem[]
    onChangeSort?: (newItem: ISortItem[], selectedItem: ISortItem) => void
    filterList?: IFilterList
    screenSize?: ScreenSize
    setFilterAttributes?: (attr: TFilterAttributes) => void
    setAllFilterAttributes?: (attr: TFilterAttributes) => void
    searchTexts?: Map<string, string>
    setSearchTexts?: (searchTexts: Map<string, string>) => void
    showApply?: boolean
    showClearAll?: boolean
    currencyListData?: CurrencyApiResponseCurrency[]
    onChangeDropdown?: (option: IDropdownItem) => void
    isItemsTab?: boolean
}

/** Filter sidebar on desktop, full-page drawer on tablet and mobile. Used by the items and activity tabs. */
const SidebarFilter = (props: ISidebarFilter) => {
    const { t } = useTranslation()
    const {
        visible,
        disabled,
        statusList,
        wordings,
        activeStatus,
        price,
        onActiveStatus,
        onCheckList,
        filterAttributes,
        onChange,
        onPriceChange,
        onClearFilter,
        onCloseFilter,
        onChangeDropdown,
        onApply,
        showApply = true,
        showClearAll = true,
        loading,
        sortItem,
        onChangeSort,
        filterList,
        allAttributes,
        setFilterAttributes,
        searchTexts,
        setSearchTexts,
        currencyListData,
        setAllFilterAttributes,
        isItemsTab
    } = props

    useTotalAttributesLoader({ enabled: isItemsTab, filterAttributes, setFilterAttributes, setAllFilterAttributes })
    const handlePrice = usePriceRangeInput(price, onPriceChange)

    const currencyOptions = useMemo<IDropdownItem[]>(() => {
        if (!currencyListData) return undefined

        const options: IDropdownItem[] = currencyListData.map((currency) => ({
            key: currency?.id,
            name: currency?.symbol,
            icon: currency?.currency_image ? (
                <Image
                    alt='currency-image'
                    className='rounded-full'
                    height={16}
                    src={currency.currency_image.trim()}
                    width={16}
                />
            ) : (
                <></>
            )
        }))
        options.unshift({ key: 'all', name: t('secondary:FILTER_ALL_CURRENCY'), icon: undefined })
        return options
    }, [currencyListData])

    const handleCheckList = (item: IAttributeItem) => {
        const clonedAttributes = structuredClone(filterAttributes)
        const clonedAllAttributes = structuredClone(allAttributes)

        const mainField = clonedAttributes.get(item?.mainFieldName)
        const subKey = mainField?.items?.get(item?.key)
        if (subKey) {
            const allMainField = clonedAllAttributes.get(item.mainFieldName)
            mainField.items.set(item.key, { ...subKey, checked: subKey.checked })
            allMainField.items.set(item.key, { ...allMainField.items.get(item.key), checked: subKey.checked })
            onCheckList?.(clonedAttributes, clonedAllAttributes)
        }

        const clonedFilterList = structuredClone(filterList)
        const attributeKey = `${item?.mainFieldName}.${item?.name}`
        if (clonedFilterList.ATTRIBUTES.value.has(attributeKey)) {
            clonedFilterList.ATTRIBUTES.value.delete(attributeKey)
        } else {
            clonedFilterList.ATTRIBUTES.value.set(attributeKey, {
                mainKey: item?.field,
                subKey: `${item?.key}`,
                text: `${item?.mainFieldName}: ${item?.name}`
            })
        }
        onChange?.(clonedFilterList)
    }

    const handleChangeStatus = (item: IFilterOption, isDrawer?: boolean) => {
        const clonedFilterList = structuredClone(filterList)
        clonedFilterList.STATUS_GROUP.subKey = `${item?.key}`
        clonedFilterList.STATUS_GROUP.text = `${item?.name}`
        onChange?.(clonedFilterList, isDrawer)
        onActiveStatus?.(item)
    }

    /** Hides the values the per-trait search box filtered out. */
    const handleAttributeSearch = (hiddenItems: IAttributeItem[], mainKey: string) => {
        const clonedAttributes = structuredClone(filterAttributes)
        clonedAttributes.get(mainKey).items = structuredClone(allAttributes)?.get?.(mainKey)?.items || new Map()
        hiddenItems?.forEach((item) => {
            clonedAttributes?.get?.(mainKey)?.items?.delete(item?.key)
        })
        setFilterAttributes(clonedAttributes)
    }

    const renderSections = (isDrawer: boolean) => (
        <>
            <FilterAccordion label={wordings?.status}>
                <ButtonGroup
                    activeTab={activeStatus?.key}
                    disabled={disabled}
                    onChange={(item) => handleChangeStatus(item, isDrawer)}
                    tabs={statusList}
                    type='BUTTON'
                />
            </FilterAccordion>
            {onPriceChange && onClearFilter && <FilterDivider />}
            {typeof onPriceChange === 'function' && (
                <PriceSection
                    currencyOptions={currencyOptions}
                    label={wordings?.price}
                    onChangeCurrency={onChangeDropdown}
                    onChangePrice={handlePrice}
                    price={price}
                    selectedCurrency={filterList?.PRICE?.currency}
                    toLabel={wordings?.to}
                />
            )}
            {isDrawer && sortItem?.length > 0 && (
                <SortSection label={wordings?.sort} onChangeSort={onChangeSort} sortItems={sortItem} />
            )}
            {filterAttributes?.size > 0 && (
                <AttributeList
                    allAttributes={allAttributes}
                    className={
                        isDrawer
                            ? 'flex w-full flex-col items-start justify-start gap-4'
                            : 'mb-spacing-xl flex flex-col items-start justify-start gap-4 overflow-auto'
                    }
                    filterAttributes={filterAttributes}
                    onChecked={handleCheckList}
                    onSearch={handleAttributeSearch}
                    searchTexts={searchTexts}
                    setSearchTexts={setSearchTexts}
                    title={wordings?.attribute}
                    wordings={{ nodata: wordings?.nodata, searchAttribute: wordings?.searchAttribute }}
                />
            )}
        </>
    )

    return (
        <>
            <div
                className={`${
                    visible ? 'w-full relative mobile:hidden tablet:hidden' : 'hidden'
                } flex flex-col items-center justify-start`}
            >
                <div className='rounded-radius-2xl border-colors-border-primary w-full border p-6'>
                    {renderSections(false)}
                    {showApply && (
                        <div className='mb-spacing-xl'>
                            <Button disabled={loading} onClick={onApply} type='primary'>
                                {wordings?.apply}
                            </Button>
                        </div>
                    )}
                    {showClearAll && (
                        <div className='flex w-full items-center justify-center'>
                            <button className='typo-body3-semi text-colors-text-secondary' onClick={() => onClearFilter?.()}>
                                {wordings?.clearAll}
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <Drawer
                containerClass='bg-colors-background-primary'
                fullPage={true}
                isShowBorderTitle={false}
                isShowCloseButton
                onApply={() => {
                    onApply?.()
                    onCloseFilter?.()
                }}
                onClear={() => {
                    onClearFilter?.()
                    onCloseFilter?.()
                }}
                onClose={onCloseFilter}
                radiusClass='rounded-t-0'
                title={t('secondary:COMMON_FILTER')}
                titleCss='typo-h3-semi text-colors-text-primary mobile:typo-body1-semi'
                visible={visible}
                wordings={{
                    clearAll: t('secondary:COMMON_CLEAR_ALL'),
                    apply: t('secondary:FILTER_APPLY')
                }}
            >
                <div className='rounded-radius-2xl flex h-full w-full flex-col items-start justify-between'>
                    <div className='w-full overflow-x-hidden'>{renderSections(true)}</div>
                </div>
            </Drawer>
        </>
    )
}

export default SidebarFilter

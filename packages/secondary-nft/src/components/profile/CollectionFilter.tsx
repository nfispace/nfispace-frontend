import dynamic from 'next/dynamic'

const Dropdown = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Dropdown/Dropdown'))
const FilterButton = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/FilterButton/FilterButton'))
const Input = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Input/Input'))

interface ICollectionFilter {
    defaultSearch?: string
    disabled?: boolean
    active?: boolean
    sort: string
    sortList: { key: string; name: string }[]
    onClickFilter: () => void
    onChangeDropdown: (sortBy: { key: string; name: string }) => void
    onSearch?: (searchValue: string) => void
    wordings: {
        filter: string
        placeHolderSearch: string
        sort: string
        lowToHigh: string
        highToLow: string
        recentlyList: string
        bestOffer: string
    }
}

const CollectionFilter = (props: ICollectionFilter) => {
    const { defaultSearch, disabled, active, sort, sortList, onClickFilter, onChangeDropdown, onSearch, wordings } = props

    return (
        <div className='flex w-full flex-col items-center justify-start'>
            <div className='mobile:gap-2 flex w-full items-center justify-start gap-4'>
                <FilterButton
                    disabled={disabled}
                    onClick={onClickFilter}
                    type={active ? 'active' : 'default'}
                    wordings={{
                        filter: wordings.filter
                    }}
                />
                <Input
                    dataTestID={{
                        input: 'search-input-collection-filter-profile',
                        closeButton: 'close-button-search-input-collection-filter-profile',
                        hint: 'hint-search-input-collection-filter-profile'
                    }}
                    defaultValue={defaultSearch}
                    onChange={(e) => onSearch(e.target.value)}
                    onClearSearch={() => onSearch('')}
                    placeholder={wordings.placeHolderSearch}
                    type='search'
                />
                <div className='desktop:block hidden'>
                    <Dropdown
                        arrowSize={14}
                        arrowType='chevron'
                        colorType='primary'
                        defaultValue={sort}
                        drawerTitle={wordings.sort}
                        iconColor='#C8C8C8'
                        onChange={(e) => onChangeDropdown(e)}
                        optionTextClassName='typo-body3-reg'
                        options={sortList}
                        valueTextClassName='typo-body2-reg'
                        widthFull={true}
                    />
                </div>
            </div>
        </div>
    )
}

export default CollectionFilter

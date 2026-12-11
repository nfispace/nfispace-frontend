import dynamic from 'next/dynamic'

const FilterButton = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/FilterButton/FilterButton'))
const Input = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Input/Input'))

interface IActivityFilterProps {
    disabled?: boolean
    defaultSearch?: string
    active?: boolean
    onClickFilter: () => void
    onSearch: (searchValue: string) => void
    wordings: {
        placeholderSearch: string
    }
}

const ActivityFilter = (props: IActivityFilterProps) => {
    const { defaultSearch, disabled, active, onClickFilter, onSearch, wordings } = props

    return (
        <div className='flex w-full flex-col items-center justify-start'>
            <div className='mobile:gap-2 flex w-full items-center justify-start gap-4'>
                <FilterButton
                    disabled={disabled}
                    onClick={onClickFilter}
                    type={active ? 'active' : 'default'}
                    wordings={{
                        filter: 'Filter'
                    }}
                />
                <Input
                    dataTestID={{
                        input: 'search-input-activity-filter-profile',
                        closeButton: 'close-button-search-input-activity-filter-profile',
                        hint: 'hint-search-input-activity-filter-profile'
                    }}
                    defaultValue={defaultSearch}
                    onChange={(e) => onSearch(e.target.value)}
                    onClearSearch={() => onSearch('')}
                    placeholder={wordings.placeholderSearch}
                    type='search'
                />
            </div>
        </div>
    )
}

export default ActivityFilter

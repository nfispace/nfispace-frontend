import { FiltersIcon } from '../../atoms/Icons/FiltersIcon'

export interface IFilterButtonProps {
    disabled?: boolean
    type?: 'active' | 'default'
    onClick: () => void
    filterCount?: number
    wordings: {
        filter: string
    }
}

const FilterButton = (props: IFilterButtonProps) => {
    const { onClick, type = 'default', disabled = false, filterCount = 0, wordings } = props
    let textColor = 'text-colors-text-on-brand'
    let tbgColor = 'bg-colors-background-secondary'

    if (disabled) {
        textColor = 'text-colors-text-tertiary'
        tbgColor = 'bg-colors-background-secondary'
    }

    return (
        <>
            {textColor && tbgColor && (
                <button
                    aria-label='filter-button'
                    className={`${
                        disabled && 'hover:text-colors-text-tertiary'
                    } desktop:p-spacing flex min-h-10 min-w-[72px] items-center justify-center gap-spacing-md rounded-radius-full p-0 desktop:min-h-[48px] desktop:min-w-[120px] ${tbgColor} ${textColor}`}
                    disabled={disabled}
                    key={`filter-button-${type}`}
                    onClick={onClick}
                >
                    <FiltersIcon size={24} />
                    <p className={`typo-body3-med hidden flex-row desktop:flex`}>
                        <span className=''>{wordings?.filter || 'Filter'}</span>
                    </p>
                    {filterCount > 0 && (
                        <p className={`typo-body3-med flex flex-row desktop:hidden`}>
                            <span className=''>{filterCount}</span>
                        </p>
                    )}
                </button>
            )}
        </>
    )
}

export default FilterButton

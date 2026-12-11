import { Checkbox } from '@marketplace/secondary-nft-uikit/src/components/atoms/Checkbox'

import { type ISortItem } from '@components/profile/SidebarFilter'

import FilterAccordion, { FilterDivider } from './FilterAccordion'

interface ISortSection {
    label?: string
    sortItems: ISortItem[]
    onChangeSort?: (newItems: ISortItem[], selectedItem: ISortItem) => void
}

/** Sort radio list, shown in the mobile drawer only (desktop uses the toolbar dropdown). */
const SortSection = ({ label, sortItems, onChangeSort }: ISortSection) => {
    const handleSelect = (event: React.MouseEvent, index: number) => {
        event?.preventDefault()
        const next = sortItems.map((item, i) => ({ ...item, checked: i === index }))
        onChangeSort(next, next[index])
    }

    return (
        <div className='w-full'>
            <FilterAccordion label={label}>
                <ul className='flex h-max w-full flex-col gap-4'>
                    {sortItems.map((item, i) => (
                        <li className='flex w-full items-center justify-between' key={`attr-items-${i}`}>
                            <div
                                className='flex cursor-pointer items-center justify-start gap-4'
                                onClick={(event) => handleSelect(event, i)}
                            >
                                <Checkbox
                                    checked={!!item?.checked}
                                    onChange={(event) => event?.preventDefault()}
                                    size='w-5 h-5'
                                    type='radio'
                                />
                                <p className='typo-body3-reg text-colors-text-primary'>{item?.name}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </FilterAccordion>
            <FilterDivider />
        </div>
    )
}

export default SortSection

import dynamic from 'next/dynamic'
import { forwardRef, useEffect, useMemo, useState } from 'react'

import { Checkbox } from '../../atoms/Checkbox'
import { NoDataIcon } from '../../atoms/Icons/NoDataIcon'

const Virtuoso = dynamic(() => import('react-virtuoso').then((mod) => mod.Virtuoso), { ssr: false })
const Input = dynamic(() => import('../Input/Input'), { ssr: false })
const Accordion = dynamic(() => import('../Accordion/Accordion').then((mod) => mod.Accordion), { ssr: false })

export interface IAttributeItem {
    mainFieldName?: string
    field?: string
    key: string
    name: string
    total: number
    checked?: boolean | false
}

export interface IAttribute {
    field: string
    name: string
    items: IAttributeItem[]
    allattrItems: IAttributeItem[]
    onChecked?: (item: IAttributeItem) => void
    wordings: {
        searchAttribute: string
        nodata: string
    }
    onSearch?: (items: IAttributeItem[]) => void
    text: string
    setText: (text: string) => void
}

const SUB_ATTRIBUTES_CONTAINER_HEIGHT = 80

const VirtuosoList = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ children, ...props }, ref) => (
    <div className='flex flex-col gap-1' data-testid='virtuoso-item-list' ref={ref} {...props}>
        {children}
    </div>
))
VirtuosoList.displayName = 'VirtuosoCustomList'

export const Attribute = (props: IAttribute) => {
    const { field, name, items, onChecked, wordings, onSearch, allattrItems, text, setText } = props

    const [listItem, setListItems] = useState<IAttributeItem[]>(items)

    useEffect(() => {
        setListItems(items)
    }, [items])

    const handleCheckList = (item: IAttributeItem) => {
        onChecked?.({ ...item, field: field, mainFieldName: name })
    }

    const handleSearchAttribute = (text: string) => {
        setText?.(text)

        if (!text && text === '') {
            setListItems(items)
            onSearch?.([])
        } else {
            const result = items?.filter((e) => e?.name?.toLowerCase()?.includes(text))
            const nonResult = allattrItems?.filter((e) => !e?.name?.toLowerCase()?.includes(text))
            setListItems(result)
            onSearch?.(nonResult)
        }
    }

    const calculatedVirtuosoHeight = useMemo(() => {
        const listItemLength = listItem?.length || 0
        const itemHeight = 28 // 28 is minimum row height of each item

        if (listItemLength * itemHeight > SUB_ATTRIBUTES_CONTAINER_HEIGHT) {
            return SUB_ATTRIBUTES_CONTAINER_HEIGHT
        }

        return listItemLength * itemHeight
    }, [listItem?.length])

    return (
        <Accordion
            arrowColor={'var(--colors-text-secondary)'}
            arrowSize={12}
            containerClass='pr-2'
            isBorder={false}
            isShow
            label={name}
            labelClass='typo-body3-semi text-colors-text-primary'
            labelContainer='grow-0 w-[60%] break-all'
            rightText={listItem?.length > 999 ? '999+' : String(listItem?.length)}
        >
            <div className='flex w-full flex-col items-start justify-start gap-4'>
                <div className='flex w-full flex-col items-start justify-start gap-4'>
                    <Input
                        className='typo-body3-reg w-full rounded-full border border-colors-border-primary bg-colors-background-primary px-4 py-[6px] text-colors-text-secondary placeholder:typo-body3-reg placeholder:text-colors-text-secondary'
                        defaultValue={text}
                        onChange={(e) => {
                            handleSearchAttribute(e?.target?.value)
                        }}
                        onClearSearch={() => {
                            handleSearchAttribute('')
                        }}
                        placeholder={wordings?.searchAttribute}
                        type='search'
                    />
                    <ul className='inline-block w-full gap-1'>
                        {listItem && listItem?.length > 0 ? (
                            <Virtuoso
                                className={`no-scrollbar mb-3`}
                                components={{
                                    List: VirtuosoList,
                                }}
                                data={listItem}
                                itemContent={(i: number, el: unknown) => {
                                    const typedEl = el as IAttributeItem
                                    return (
                                        <li
                                            className='flex w-full items-center justify-between px-1 py-[2px]'
                                            key={`attr-items-${i}`}
                                        >
                                            <div
                                                className='flex cursor-pointer items-center justify-start gap-2 truncate'
                                                onClick={(event) => {
                                                    event?.preventDefault()
                                                    let lst = [...listItem]
                                                    lst[i].checked = !lst[i]?.checked
                                                    setListItems([...lst])
                                                    handleCheckList(typedEl)
                                                }}
                                            >
                                                <Checkbox
                                                    checked={typedEl?.checked ? true : false}
                                                    onChange={(evt) => {
                                                        evt?.preventDefault()
                                                    }}
                                                    type='checkbox'
                                                />
                                                <p className='typo-body3-reg truncate text-colors-text-primary'>
                                                    {typedEl?.name}
                                                </p>
                                            </div>
                                            <p className='typo-body3-reg text-colors-text-secondary'>{typedEl?.total}</p>
                                        </li>
                                    )
                                }}
                                style={{
                                    height: calculatedVirtuosoHeight,
                                    width: '100%',
                                }}
                                totalCount={listItem?.length || 0}
                            />
                        ) : (
                            <div className='flex w-full flex-col items-center justify-center gap-4 p-4'>
                                <NoDataIcon size={80} />
                                <p className='typo-body2-semi text-[var(--colors-text-tertiary)]'>{wordings?.nodata}</p>
                            </div>
                        )}
                    </ul>
                </div>
            </div>
        </Accordion>
    )
}

export default Attribute

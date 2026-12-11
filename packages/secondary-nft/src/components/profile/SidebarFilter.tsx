import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useMemo, useState } from 'react'

const Accordion = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Accordion/Accordion'))
const ButtonGroup = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/ButtonGroup/ButtonGroup'))
const Checkbox = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Checkbox/Checkbox'))
const Drawer = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Drawer/Drawer'))

export interface ISortItem {
    key: string
    name: string
    checked?: boolean
}

interface ISidebarFilter {
    visible?: boolean
    disabled?: boolean
    eventTypeList: { key: string; name: string }[]
    wordings: {
        eventType: string
        sort: string
    }
    activeEventType: string
    onChangeEventType?: (item: { key: string; name: string }) => void
    onChangeSortBy?: (item: { key: string; name: string }) => void
    /** display or hidden drawer(mobile, tablet) and filter group(desktop) */
    onCloseFilter?: () => void
    contianerClassName?: string
    sortItem?: ISortItem[]
    updateSortItem?: (newItem: ISortItem[]) => void
}

const SidebarFilter = (props: ISidebarFilter) => {
    const {
        visible,
        disabled,
        eventTypeList,
        wordings,
        activeEventType,
        onChangeEventType,
        onChangeSortBy,
        onCloseFilter,
        contianerClassName,
        sortItem,
        updateSortItem
    } = props
    const { t } = useTranslation()

    const [filterEventTypeHolding, setFilterEventTypeHolding] = useState<{ key: string; name: string }>(eventTypeList[0])
    const [filterSortByHolding, setFilterSortByHolding] = useState<{ key: string; name: string }>(sortItem ? sortItem[0] : null)
    const handleChangeEventTypeButtonKey = (item: { key: string; name: string }) => {
        // keep the drawer (mobile/tablet) in step with the desktop selection
        setFilterEventTypeHolding(item)
        onChangeEventType(item)
    }

    const isShow = useMemo(() => {
        if (visible) {
            return `${contianerClassName} w-full relative mobile:hidden tablet:hidden`
        } else {
            return 'hidden'
        }
    }, [visible])

    // Drawer selections are held locally and only applied when the reader taps Apply.
    const handleChangeEventTypeInDrawer = (item: { key: string; name: string }) => {
        setFilterEventTypeHolding(item)
    }
    const handleChangeSortByInDrawer = (item: { key: string; name: string }) => {
        setFilterSortByHolding(item)
    }

    const handleApplyFilter = () => {
        onCloseFilter()
        onChangeEventType(filterEventTypeHolding)
        onChangeSortBy && onChangeSortBy(filterSortByHolding)
        setFilterEventTypeHolding(null)
        setFilterSortByHolding(null)
    }
    const handleClearAllFilter = () => {
        setFilterEventTypeHolding(eventTypeList[0])
        setFilterSortByHolding(null)
        onChangeEventType(eventTypeList[0])
    }

    const handleCloseDrawer = () => {
        setFilterEventTypeHolding(null)
        setFilterSortByHolding(null)
        onCloseFilter()
    }
    return (
        <>
            <div className={`${isShow} flex flex-col items-center justify-start transition-all duration-300 ease-in-out`}>
                <div className='rounded-radius-2xl border-colors-border-primary w-full border p-6'>
                    <Accordion
                        isBorder={false}
                        isShow
                        label={String(wordings?.eventType)}
                        labelClass='typo-body2-semi text-colors-text-primary'
                    >
                        <ButtonGroup
                            activeTab={activeEventType}
                            disabled={disabled}
                            onChange={handleChangeEventTypeButtonKey}
                            tabs={eventTypeList}
                            type='BUTTON'
                        />
                    </Accordion>
                </div>
            </div>
            <Drawer
                containerClass='bg-colors-background-primary'
                fullPage={true}
                isShowBorderTitle={false}
                isShowCloseButton
                onApply={handleApplyFilter}
                onClear={handleClearAllFilter}
                onClose={handleCloseDrawer}
                title='Filter'
                titleCss='mb-4 typo-h3-semi text-colors-text-primary mobile:typo-body1-semi'
                visible={visible}
                wordings={{
                    clearAll: t('secondary:COMMON_CLEAR_ALL'),
                    apply: t('secondary:FILTER_APPLY')
                }}
            >
                <div className='rounded-radius-2xl mobile:pb-4 mobile:rounded-none flex h-full w-full flex-col items-start justify-between'>
                    <div className='bg-color flex w-full flex-col gap-4 overflow-x-hidden'>
                        <Accordion
                            isBorder={false}
                            isShow
                            label={String(wordings?.eventType)}
                            labelClass='typo-body2-semi text-colors-text-primary'
                        >
                            <>
                                <ButtonGroup
                                    activeTab={filterEventTypeHolding ? filterEventTypeHolding?.key : activeEventType}
                                    disabled={disabled}
                                    onChange={handleChangeEventTypeInDrawer}
                                    tabs={eventTypeList}
                                    type='BUTTON'
                                />
                                <div className='w-full pt-4'>
                                    <div className='border-colors-border-primary my-1 w-full border-t'></div>
                                </div>
                            </>
                        </Accordion>
                        {sortItem && sortItem?.length !== 0 && updateSortItem && (
                            <Accordion
                                isBorder={false}
                                isShow
                                label={String(wordings?.sort)}
                                labelClass='typo-body2-semi text-colors-text-primary'
                            >
                                <ul className='flex h-max w-full flex-col gap-4'>
                                    {sortItem?.map((e, i) => (
                                        <li className='flex w-full items-center justify-between' key={`attr-items-${i}`}>
                                            <div
                                                className='flex cursor-pointer items-center justify-start gap-4'
                                                onClick={(event) => {
                                                    event?.preventDefault()
                                                    updateSortItem(
                                                        sortItem.map((item, index) => ({
                                                            ...item,
                                                            checked: index === i ? !item.checked : false
                                                        }))
                                                    )
                                                    handleChangeSortByInDrawer(sortItem[i])
                                                }}
                                            >
                                                <Checkbox
                                                    checked={e?.checked ? true : false}
                                                    onChange={(event) => {
                                                        event?.preventDefault()
                                                    }}
                                                    size='w-5 h-5'
                                                    type='radio'
                                                />
                                                <p className='typo-body3-reg text-colors-text-primary'>{e?.name}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </Accordion>
                        )}
                    </div>
                </div>
            </Drawer>
        </>
    )
}

export default SidebarFilter

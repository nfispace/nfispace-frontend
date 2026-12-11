import Link from 'next/link'
import { Fragment, useEffect, useRef, useState } from 'react'

import { SortToggleIcon } from '../../atoms/Icons/SortToggleIcon'
import NoDataContainer from '../../molecules/NoDataContainer/NoDataContainer'
import { Pagination } from '../../molecules/Pagination'

export interface IHeaders {
    key: string
    label: string
    /** set span class */
    labelClassName?: string
    /** set th class */
    className?: string
    /** set td class */
    columnClassName?: string
    isSort?: boolean
    sort?: string
    width?: string
    /** set special record */
    isSpecial?: boolean
    /** display only desktop screen */
    isDesktop?: boolean
}

export interface ITableSort {
    sortBy: string
    sortDirection: 'ASC' | 'DESC' | undefined
}

export interface IMainTableProps {
    loading?: boolean
    header: Array<IHeaders>
    numberRow: number
    tableClassName?: string
    borderHeaderClass?: string
    rowHeaderClassName?: string
    rowBodyClassName?: string
    tdClassName?: string
    containerClassName?: string
    skeletonClassName?: string
    skeletonRowClassName?: string
    headerClassName?: string
    /**
     * Optional because a caller may not know it. An endpoint whose result is
     * millions of rows cannot afford to count them on every page, so it
     * answers "is there another one" instead -- see hasNextPage.
     */
    totalData?: number
    /**
     * Stands in for totalData where there is no total: whether a page after
     * this one exists. Without a total the bar cannot say "of N" or jump to
     * the last page, and hideEdgeButtons drops the jumps.
     */
    hasNextPage?: boolean
    hideEdgeButtons?: boolean
    hidePagination?: boolean
    onSort?: (sort: ITableSort[]) => void
    onSingleSort?: (sort: ITableSort) => void
    onPaginate?: (page: number) => void
    /** array contain href for Link */
    linksHref?: string[]
    centerPagination?: boolean
    itemPerPage: number
    currentPage?: number
    data: Array<any>
    borderHeaders?: boolean
    tdItemClass?: string
    tdFirstItemClass?: string
    /** show special record only */
    isShowSpecial?: boolean
    /** set class name to tbody */
    tbodyClassName?: string
    /** set name to fix duplicate key "aaa-bbb" */
    tableName?: string
    skeletonContainerClass?: string
    wordings?: {
        noData: string
    }
    disableTableScrollbar?: boolean
    specialTdClassName?: string
    error?: any
}

export const MainTable = (props: IMainTableProps) => {
    const {
        loading,
        header,
        tableClassName,
        containerClassName,
        tdItemClass,
        rowHeaderClassName,
        headerClassName,
        tbodyClassName,
        rowBodyClassName,
        tdClassName,
        /** number of skeleton row */
        numberRow,
        skeletonRowClassName,
        totalData,
        hasNextPage,
        hideEdgeButtons,
        borderHeaders = true,
        hidePagination = false,
        onPaginate,
        centerPagination = false,
        itemPerPage,
        currentPage,
        onSort,
        onSingleSort,
        data,
        tableName = 'table-name',
        isShowSpecial = false,
        tdFirstItemClass,
        wordings = { noData: 'No offer yet' },
        linksHref,
        disableTableScrollbar,
        specialTdClassName,
    } = props

    const [defaultPage, setDefaultPage] = useState(1)
    const [sorts, setSort] = useState(header)
    const tableRef = useRef<HTMLDivElement>(null)

    const handlePageChange = (p: number) => {
        setDefaultPage(p)
        typeof onPaginate === 'function' && onPaginate(p)
    }

    useEffect(() => {
        if (sorts) {
            const s = sorts
                ?.filter((i) => i?.isSort && i?.sort !== undefined && i?.sort !== '')
                ?.map((i) => {
                    return { sortBy: i?.key, sortDirection: i?.sort }
                })
            onSort && onSort(s as ITableSort[])
        }
    }, [sorts])

    useEffect(() => {
        if (tableRef?.current) {
            tableRef?.current?.scrollTo({
                left: 0,
                behavior: 'smooth',
            })
        }
    }, [currentPage])

    const handleHeaderSort = (index: number) => {
        // Note : not use multiple , let sortList = [...sorts]
        setDefaultPage(1)
        let sortList = [
            ...sorts?.map((i, id) => {
                if (index !== id) {
                    return { ...i, sort: '' }
                } else {
                    return { ...i }
                }
            }),
        ]
        switch (sortList[index]?.sort) {
            case 'DESC':
                sortList[index].sort = 'ASC'
                break
            case 'ASC':
                sortList[index].sort = ''
                break
            default:
                sortList[index].sort = 'DESC'
                break
        }
        setSort(sortList)

        onSingleSort &&
            onSingleSort({
                sortBy: sortList[index]?.key,
                sortDirection: sortList[index]?.sort ? (sortList[index]?.sort as 'ASC' | 'DESC') : undefined,
            })
    }

    // Note : border hover and radius
    const SkeletonContainer = () => {
        return (
            <table
                className={`h-full w-full min-w-max table-auto bg-colors-background-primary ${
                    tableClassName ? tableClassName : ''
                }`}
                id='skeleton-field'
            >
                <thead>
                    <tr className={`${rowHeaderClassName ? rowHeaderClassName : ''}`}>
                        {header &&
                            header.map((h: IHeaders, i: number) => {
                                return (
                                    <th
                                        className={`${h.className ? h.className : ''} ${
                                            i < header?.length - 1
                                                ? borderHeaders && header[i + 1]?.label
                                                    ? 'border-r'
                                                    : ''
                                                : ''
                                        } ${h?.isSort ? 'cursor-pointer' : ''}`}
                                        key={`header-${i}-${h.key}-${tableName}`}
                                        scope='col'
                                        style={{ width: h?.width }}
                                    >
                                        <div
                                            className={`flex items-center justify-between ${
                                                headerClassName ? headerClassName : ''
                                            }`}
                                            onClick={() => {
                                                handleHeaderSort(i as number)
                                            }}
                                        >
                                            <span
                                                className={`${
                                                    h.labelClassName || 'typo-body3-semi text-colors-text-primary'
                                                } whitespace-nowrap`}
                                            >
                                                {h?.label}
                                            </span>
                                            {h?.isSort && (
                                                <div className={`flex w-fit min-w-[12px] flex-col items-center justify-center`}>
                                                    <SortToggleIcon
                                                        disabled={sorts[i].sort !== 'DESC' && sorts[i].sort !== 'ASC'}
                                                        toggle={sorts[i].sort === 'ASC'}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    </th>
                                )
                            })}
                    </tr>
                </thead>
                <tbody className={`${tbodyClassName ? tbodyClassName : ``}`}>
                    {numberRow &&
                        Array.from(Array(numberRow)).map((_value, index) => {
                            return (
                                <tr
                                    className={rowBodyClassName ? rowBodyClassName : ''}
                                    key={`skeleton-tr-${index}-${tableName}`}
                                    style={{ minHeight: '40px !important' }}
                                >
                                    {header?.length > 0 &&
                                        header?.map((_h, i) => {
                                            return (
                                                <td
                                                    className={`${tdClassName ? tdClassName : ''}`}
                                                    key={`skeleton-td-${index}-${i}-${tableName}`}
                                                >
                                                    <div className={`${skeletonRowClassName} flex items-center`}>
                                                        <div
                                                            className={`h-4 w-full min-w-max animate-pulse rounded-md bg-zinc-800 pb-2 pr-2`}
                                                        ></div>
                                                    </div>
                                                </td>
                                            )
                                        })}
                                </tr>
                            )
                        })}
                </tbody>
            </table>
        )
    }

    return (
        <div className={`h-max ${containerClassName} relative ${loading && 'overflow-hidden'}`}>
            {loading ? (
                <div className={`no-scrollbar flex min-w-max`}>
                    <SkeletonContainer />
                </div>
            ) : data?.length > 0 ? (
                <>
                    <div className=' flex w-full'>
                        <div
                            className={`no-scrollbar relative w-full ${disableTableScrollbar ? '' : 'overflow-x-scroll'} ${
                                loading ? 'min-h-[80px]' : ''
                            }`}
                            ref={tableRef}
                        >
                            <div className='w-full'>
                                {/* Note : normal field */}
                                <table
                                    className={`h-full w-full min-w-max table-auto ${tableClassName ? tableClassName : ''}`}
                                    id='normal-field'
                                >
                                    <thead>
                                        <tr className={rowHeaderClassName ? rowHeaderClassName : ''}>
                                            {header &&
                                                header?.map(
                                                    (h, i) =>
                                                        (typeof h.isSpecial === 'undefined' || h.isSpecial === false) && (
                                                            <th
                                                                className={`${h.className ? h.className : ''} ${
                                                                    i < header?.length - 1
                                                                        ? borderHeaders && header[i + 1]?.label
                                                                            ? 'border-r border-colors-foreground-tertiary'
                                                                            : ''
                                                                        : ''
                                                                } ${h?.isSort ? 'cursor-pointer' : ''}`}
                                                                key={`header-${i}-${h.key}-${tableName}`}
                                                                scope='col'
                                                                style={{ width: h?.width }}
                                                            >
                                                                <div
                                                                    className={`flex items-center justify-between ${
                                                                        headerClassName ? headerClassName : ''
                                                                    }`}
                                                                    onClick={() => {
                                                                        handleHeaderSort(i as number)
                                                                    }}
                                                                >
                                                                    <span
                                                                        className={`${
                                                                            h.labelClassName ||
                                                                            'typo-body3-semi text-colors-text-primary'
                                                                        } whitespace-nowrap`}
                                                                    >
                                                                        {h?.label}
                                                                    </span>
                                                                    {h?.isSort && (
                                                                        <div
                                                                            className={`flex w-fit min-w-[12px] flex-col items-center justify-center`}
                                                                        >
                                                                            <SortToggleIcon
                                                                                disabled={
                                                                                    sorts[i].sort !== 'DESC' &&
                                                                                    sorts[i].sort !== 'ASC'
                                                                                }
                                                                                toggle={sorts[i].sort === 'ASC'}
                                                                            />
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </th>
                                                        ),
                                                )}
                                        </tr>
                                    </thead>
                                    <tbody className={`${tbodyClassName ? tbodyClassName : ``}`}>
                                        {data?.map((item, i) => (
                                            <tr
                                                className={rowBodyClassName ? rowBodyClassName : ''}
                                                key={`body-tr-${i}-${tableName}`}
                                                style={{ minHeight: '40px !important' }}
                                            >
                                                {header &&
                                                    header?.map((h, index) => (
                                                        <Fragment key={`body-td-${i}-${index}-${tableName}`}>
                                                            {(typeof h.isSpecial === 'undefined' || h.isSpecial === false) && (
                                                                <td
                                                                    className={`${tdClassName ? tdClassName : ''} ${
                                                                        h.isDesktop !== undefined
                                                                            ? h.isDesktop
                                                                                ? `hidden desktop:table-cell`
                                                                                : `table-cell desktop:hidden`
                                                                            : ``
                                                                    }`}
                                                                    headers={h?.key}
                                                                >
                                                                    {linksHref ? (
                                                                        <Link
                                                                            className='flex h-full w-full items-center '
                                                                            href={linksHref[i]}
                                                                        >
                                                                            <div
                                                                                className={
                                                                                    index === 0 && tdFirstItemClass
                                                                                        ? tdFirstItemClass
                                                                                        : `${
                                                                                              tdItemClass && index !== 0
                                                                                                  ? tdItemClass
                                                                                                  : ''
                                                                                          } flex items-center`
                                                                                }
                                                                            >
                                                                                {item[h?.key]}
                                                                            </div>
                                                                        </Link>
                                                                    ) : (
                                                                        <div
                                                                            className={
                                                                                index === 0 && tdFirstItemClass
                                                                                    ? tdFirstItemClass
                                                                                    : `${
                                                                                          tdItemClass && index !== 0
                                                                                              ? tdItemClass
                                                                                              : ''
                                                                                      } flex items-center`
                                                                            }
                                                                        >
                                                                            {item?.[h?.key]}
                                                                        </div>
                                                                    )}
                                                                </td>
                                                            )}
                                                        </Fragment>
                                                    ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                        {/* Note : special field */}
                        {isShowSpecial && (
                            <table className={`h-full table-auto ${tableClassName ? tableClassName : ''}`} id='special-field'>
                                <thead>
                                    <tr className={rowHeaderClassName ? rowHeaderClassName : ''}>
                                        {header &&
                                            header?.map((h, i) => (
                                                <Fragment key={`special-header-th-${i}-${h.key}-${tableName}`}>
                                                    {isShowSpecial && h?.isSpecial && (
                                                        <th
                                                            className={`${h.className ? h.className : ''} ${
                                                                i < header?.length - 1
                                                                    ? borderHeaders && header[i + 1]?.label
                                                                        ? 'border-r'
                                                                        : ''
                                                                    : ''
                                                            } ${h?.isSort ? 'cursor-pointer' : ''}`}
                                                            scope='col'
                                                            style={{ width: h?.width }}
                                                        >
                                                            <div
                                                                className={`flex items-center justify-between ${
                                                                    headerClassName ? headerClassName : ''
                                                                }`}
                                                                onClick={() => {
                                                                    handleHeaderSort(i as number)
                                                                }}
                                                            >
                                                                <span
                                                                    className={`${
                                                                        h.labelClassName ||
                                                                        'typo-body3-semi text-colors-text-primary'
                                                                    } whitespace-nowrap`}
                                                                >
                                                                    {h?.label}
                                                                </span>
                                                                {h?.isSort && (
                                                                    <div
                                                                        className={`flex w-fit min-w-[12px] flex-col items-center justify-center`}
                                                                    >
                                                                        <SortToggleIcon
                                                                            disabled={
                                                                                sorts[i].sort !== 'DESC' &&
                                                                                sorts[i].sort !== 'ASC'
                                                                            }
                                                                            toggle={sorts[i].sort === 'ASC'}
                                                                        />
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </th>
                                                    )}
                                                </Fragment>
                                            ))}
                                    </tr>
                                </thead>

                                <tbody className={`${tbodyClassName ? tbodyClassName : ``}`}>
                                    {data?.map((item, i) => (
                                        <tr
                                            className={rowBodyClassName ? rowBodyClassName : ''}
                                            key={`special-body-tr-${i}-${tableName}`}
                                            style={{ minHeight: '40px !important' }}
                                        >
                                            {header &&
                                                header?.map((h, index) => (
                                                    <Fragment key={`special-body-td-${h.key}-${index}-${tableName}`}>
                                                        {isShowSpecial && h?.isSpecial && (
                                                            <td
                                                                className={`${tdClassName ? tdClassName : ''}  ${
                                                                    specialTdClassName ? specialTdClassName : ''
                                                                }`}
                                                                headers={h?.key}
                                                            >
                                                                <div
                                                                    className={
                                                                        index === 0 && tdFirstItemClass
                                                                            ? tdFirstItemClass
                                                                            : `${
                                                                                  tdItemClass && index !== 0 ? tdItemClass : ''
                                                                              } flex items-center`
                                                                    }
                                                                >
                                                                    {item?.[h?.key]}
                                                                </div>
                                                            </td>
                                                        )}
                                                    </Fragment>
                                                ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </>
            ) : (
                <NoDataContainer wordings={{ noData: wordings.noData }} />
            )}

            {!hidePagination && !loading && data?.length > 0 && (
                <div
                    className={`flex w-full items-center pt-spacing-xl ${centerPagination ? 'justify-center' : 'justify-start'} `}
                >
                    <Pagination
                        hasNextPage={hasNextPage}
                        hideEdgeButtons={hideEdgeButtons}
                        onPageChange={handlePageChange}
                        page={currentPage || defaultPage}
                        pageSize={itemPerPage}
                        totalItems={totalData}
                    />
                </div>
            )}
        </div>
    )
}

export default MainTable

import React, { FC, useEffect, useMemo, useState } from 'react'

import { ChevronBarLeftPagination } from '../../atoms/Icons/ChevronBarLeftPagination/ChevronBarLeftPagination'
import { ChevronLeftPagination } from '../../atoms/Icons/ChevronLeftPagination/ChevronLeftPagination'

export interface IPagination {
    disable?: boolean
    hideEdgeButtons?: boolean
    /**
     * Cursor-paged callers have no total, so the page count is unknowable.
     * They pass hasNextPage from the presence of the response's next_cursor
     * instead, and the label drops the "of N" part.
     */
    hasNextPage?: boolean
    onPageChange: (page: number) => void
    totalItems?: number
    pageSize: number
    page: number
}

interface IPageControl {
    children: JSX.Element
    onClick: () => void
    disable: boolean
}

interface PaginationHook {
    /**
     * Optional for the same reason IPagination.totalItems is: a cursor-paged
     * caller has no total to give. It was left required when that prop was
     * widened, which typechecks only because the two are never compared --
     * `tsc` on this package reports it at the call site below.
     */
    totalItems?: number
    pageSize: number
}

const usePagination = ({ totalItems, pageSize }: PaginationHook) => {
    const totalPageCount = useMemo(() => {
        // NaN when there is no total, which is what the caller reads as
        // "unknowable" -- see totalKnown below. Returning 0 instead would be a
        // legitimate page count and would claim the result is empty.
        if (totalItems === undefined) {
            return NaN
        }

        return Math.ceil(totalItems / pageSize)
    }, [totalItems, pageSize])

    return totalPageCount
}

export const Pagination: FC<IPagination> = (props: IPagination) => {
    const { onPageChange, totalItems, pageSize, page, hideEdgeButtons, hasNextPage } = props

    const [curPage, setCurPage] = useState(page)

    useEffect(() => {
        setCurPage(page)
    }, [page])

    const totalPageCount = usePagination({
        totalItems: totalItems,
        pageSize,
    })

    // Cursor-paged callers pass no totalItems, which makes totalPageCount NaN.
    // Every "am I on the last page" decision switches to hasNextPage there.
    const totalKnown = Number.isFinite(totalPageCount) && totalPageCount > 0
    const isLastPage = totalKnown ? curPage === totalPageCount : !hasNextPage

    const onNext = () => {
        setCurPage(curPage + 1)
        onPageChange(curPage + 1)
    }

    const onPrevious = () => {
        setCurPage(curPage - 1)
        onPageChange(curPage - 1)
    }

    const onLastPage = () => {
        onPageChange(totalPageCount)
        setCurPage(totalPageCount)
    }

    const onFirstPage = () => {
        setCurPage(1)
        onPageChange(1)
    }

    const PageControl = (props: IPageControl) => {
        const { children, onClick, disable } = props
        return (
            <button
                className='flex h-8 w-8 items-center justify-center rounded-lg border border-colors-border-secondary hover:bg-colors-component-buttons-tertiary-background-hover disabled:border-colors-border-secondary disabled:bg-colors-component-buttons-secondary-error-background'
                disabled={disable}
                onClick={onClick}
            >
                {children}
            </button>
        )
    }

    return (
        <div className={`flex w-full justify-end`}>
            <div className='flex h-8 gap-[5px]'>
                {!hideEdgeButtons && (
                    <PageControl disable={curPage === 1} onClick={() => onFirstPage()}>
                        <ChevronBarLeftPagination
                            color={curPage === 1 ? 'var(--colors-foreground-disabled)' : 'var(--colors-text-primary)'}
                            size={16}
                        />
                    </PageControl>
                )}
                <PageControl disable={curPage === 1} onClick={() => onPrevious()}>
                    <ChevronLeftPagination
                        color={curPage === 1 ? 'var(--colors-foreground-disabled)' : 'var(--colors-text-primary)'}
                        size={16}
                    />
                </PageControl>
                <div className='typo-body2-reg flex h-full w-max justify-center rounded-lg border border-colors-border-secondary px-2.5 py-1 text-center text-white'>
                    {totalKnown ? `Page ${curPage} of ${totalPageCount}` : `Page ${curPage}`}
                </div>
                <PageControl disable={isLastPage} onClick={() => onNext()}>
                    <div className='rotate-180'>
                        <ChevronLeftPagination
                            color={isLastPage ? 'var(--colors-foreground-disabled)' : 'var(--colors-text-primary)'}
                            size={16}
                        />
                    </div>
                </PageControl>
                {!hideEdgeButtons && totalKnown && (
                    <PageControl disable={isLastPage} onClick={() => onLastPage()}>
                        <div className='rotate-180'>
                            <ChevronBarLeftPagination
                                color={isLastPage ? 'var(--colors-foreground-disabled)' : 'var(--colors-text-primary)'}
                                size={16}
                            />
                        </div>
                    </PageControl>
                )}
            </div>
        </div>
    )
}

export default React.memo(Pagination)

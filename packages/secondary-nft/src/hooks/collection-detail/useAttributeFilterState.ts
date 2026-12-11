import { useEffect, useRef, useState } from 'react'

import { type TFilterAttributes } from '@components/collection-detail/types'

import { parseAttributeEntry } from './collectionItemsFilter.utils'

/**
 * Attribute checkboxes of the sidebar.
 * `allFilterAttributes` holds every attribute; `filterAttributes` is the subset left visible
 * by the per-trait search boxes.
 */
export const useAttributeFilterState = (initialSelected?: string[]) => {
    const [filterAttributes, setFilterAttributes] = useState<TFilterAttributes>(new Map())
    const [allFilterAttributes, setAllFilterAttributes] = useState<TFilterAttributes>(new Map())
    const [searchTexts, setSearchTexts] = useState<Map<string, string>>(new Map())

    // The sidebar fetches the attribute list only when it first opens, so attributes restored
    // from the URL can only be ticked once that list arrives. This runs once: mirroring the
    // applied filter continuously would re-tick boxes the reader unticks before pressing Apply.
    const hasSeededAttributes = useRef(false)
    useEffect(() => {
        if (hasSeededAttributes.current) return
        if (!initialSelected?.length || allFilterAttributes.size === 0) return
        hasSeededAttributes.current = true

        const next = structuredClone(allFilterAttributes)
        let changed = false

        initialSelected.forEach((entry) => {
            const { mainKey, subKey } = parseAttributeEntry(entry)
            const item = next.get(mainKey)?.items?.get(subKey)
            if (item && !item.checked) {
                next.get(mainKey).items.set(subKey, { ...item, checked: true })
                changed = true
            }
        })

        if (changed) {
            setFilterAttributes(next)
            setAllFilterAttributes(next)
        }
    }, [allFilterAttributes])

    const setBoth = (attributes: TFilterAttributes) => {
        setFilterAttributes(attributes)
        setAllFilterAttributes(attributes)
    }

    const uncheckAll = () => {
        const cloned = structuredClone(allFilterAttributes)
        cloned?.forEach((group) => {
            group?.items?.forEach((item) => {
                item.checked = false
            })
        })
        setBoth(cloned)

        // Cleared in place on purpose: the Map identity stays the same, so this does not re-render
        searchTexts.clear()
        setSearchTexts(searchTexts)
    }

    /** Unticks one attribute and resets every search box if it existed. Always resets the visible subset. */
    const uncheck = (mainKey: string, subKey: string) => {
        const cloned = structuredClone(allFilterAttributes)
        const selectedAttr = cloned?.get(mainKey)?.items?.get(subKey)

        if (selectedAttr) {
            const clonedSearchTexts = structuredClone(searchTexts)
            clonedSearchTexts.clear()
            setSearchTexts(clonedSearchTexts)
            cloned.get(mainKey)?.items?.set(subKey, { ...selectedAttr, checked: false })
        }
        setBoth(cloned)
    }

    return {
        filterAttributes,
        setFilterAttributes,
        allFilterAttributes,
        setAllFilterAttributes,
        searchTexts,
        setSearchTexts,
        uncheckAll,
        uncheck
    }
}

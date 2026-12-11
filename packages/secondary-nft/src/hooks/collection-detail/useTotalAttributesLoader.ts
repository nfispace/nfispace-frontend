import { useRouter } from 'next/router'
import { useEffect } from 'react'

import { type NftServiceTotalAttribute } from '@services/secondary/data-contracts'
import { useNftTotalAttributes } from '@hooks/swr-api/nftApi'
import { type TFilterAttributes } from '@components/collection-detail/types'

/** Adds every trait value from the API to the attribute map, unchecked. */
const mergeTotalAttributes = (current: TFilterAttributes, totals: NftServiceTotalAttribute[]) => {
    const merged = structuredClone(current)

    totals.forEach((attr) => {
        attr?.values?.forEach((val) => {
            const item = { key: val?.value, name: val?.value, total: val?.total, checked: false }
            const group = merged.get(`${attr?.trait_type}`)
            if (group) {
                group.items.set(`${val?.value}`, item)
            } else {
                merged.set(`${attr?.trait_type}`, {
                    field: attr?.trait_type,
                    name: attr?.trait_type,
                    items: new Map().set(`${val?.value}`, item)
                })
            }
        })
    })

    return merged
}

interface IUseTotalAttributesLoader {
    enabled: boolean
    filterAttributes: TFilterAttributes
    setFilterAttributes: (attributes: TFilterAttributes) => void
    setAllFilterAttributes: (attributes: TFilterAttributes) => void
}

/** Loads the collection's attribute list and merges it into the filter, unchecked. */
export const useTotalAttributesLoader = ({
    enabled,
    filterAttributes,
    setFilterAttributes,
    setAllFilterAttributes
}: IUseTotalAttributesLoader) => {
    const router = useRouter()
    const contractAddress = typeof router.query.id === 'string' ? router.query.id : null
    const { data: getNftTotalAttributeData } = useNftTotalAttributes(enabled ? contractAddress : null)

    useEffect(() => {
        if (!enabled || !(getNftTotalAttributeData?.items?.length > 0)) return

        const merged = mergeTotalAttributes(filterAttributes, getNftTotalAttributeData.items)
        setAllFilterAttributes(merged)
        setFilterAttributes(merged)
    }, [getNftTotalAttributeData?.items])
}

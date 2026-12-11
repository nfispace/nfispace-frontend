import dynamic from 'next/dynamic'
import { useState } from 'react'

import { type IAttributeItem } from '@marketplace/secondary-nft-uikit/src/components/molecules/Attribute/Attribute'

import { type IAttributeGroup, type TFilterAttributes } from '../types'

const Virtuoso = dynamic(() => import('react-virtuoso').then((mod) => mod.Virtuoso), { ssr: false })
const Attribute = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Attribute/Attribute'))

const ATTRIBUTES_CONTAINER_HEIGHT = 360

interface IAttributeList {
    className: string
    title: string
    filterAttributes: TFilterAttributes
    allAttributes: TFilterAttributes
    searchTexts: Map<string, string>
    setSearchTexts: (searchTexts: Map<string, string>) => void
    onChecked: (item: IAttributeItem) => void
    onSearch: (items: IAttributeItem[], mainKey: string) => void
    wordings: {
        nodata: string
        searchAttribute: string
    }
}

/** Virtualised list of attribute groups, capped at ATTRIBUTES_CONTAINER_HEIGHT. */
const AttributeList = ({
    className,
    title,
    filterAttributes,
    allAttributes,
    searchTexts,
    setSearchTexts,
    onChecked,
    onSearch,
    wordings
}: IAttributeList) => {
    const [height, setHeight] = useState(ATTRIBUTES_CONTAINER_HEIGHT)
    const entries = [...filterAttributes]

    return (
        <div className={className}>
            <p className='typo-body2-semi text-colors-text-primary'>{title}</p>
            <Virtuoso
                data={entries}
                itemContent={(i: number, entry: unknown) => {
                    const [attrKey, attrValue] = entry as [string, IAttributeGroup]
                    return (
                        <Attribute
                            allattrItems={[...(allAttributes?.get(attrKey)?.items?.values() ?? [])]}
                            field={attrValue?.field}
                            items={[...attrValue?.items.values()]}
                            key={`attr-status-${i}`}
                            name={attrValue?.name}
                            onChecked={onChecked}
                            onSearch={(items) => onSearch(items, attrValue?.field)}
                            setText={(text) => {
                                // Mutated in place: the text is kept for the next render without causing one
                                searchTexts.set(attrValue?.field, text)
                                setSearchTexts(searchTexts)
                            }}
                            text={searchTexts.get(attrValue?.field)}
                            wordings={wordings}
                        />
                    )
                }}
                style={{ height, width: '100%', minHeight: 1, maxHeight: ATTRIBUTES_CONTAINER_HEIGHT }}
                totalCount={entries.length}
                totalListHeightChanged={(listHeight) => setHeight(Math.min(listHeight, ATTRIBUTES_CONTAINER_HEIGHT))}
            />
        </div>
    )
}

export default AttributeList

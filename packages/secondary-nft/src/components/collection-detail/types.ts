import { type IAttributeItem } from '@marketplace/secondary-nft-uikit/src/components/molecules/Attribute/Attribute'

export interface IFilterOption {
    key: string
    name: string
}

export interface IPrice {
    min?: number | string
    max?: number | string
}

export interface IAttributeGroup {
    field: string
    name: string
    items: Map<string, IAttributeItem>
}

/** Attribute groups keyed by trait type. */
export type TFilterAttributes = Map<string, IAttributeGroup>

interface IFilterChip {
    mainKey: string
    subKey: string
    text: string
}

export interface IFilterList {
    STATUS_GROUP: IFilterChip
    SORT?: IFilterChip
    PRICE?: IFilterChip & {
        price: IPrice
        currency: string
    }
    ATTRIBUTES?: {
        mainKey: string
        subKey: string
        value: Map<string, IFilterChip>
    }
}

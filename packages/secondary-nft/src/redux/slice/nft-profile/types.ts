interface IProfileBatchAttribute {
    trait_type: string
    value: string
}

export interface IProfileBatchItem {
    name?: string
    description?: string
    attributes?: IProfileBatchAttribute[]
    hashtags?: string[]
    thumbnail_image?: string
    image?: string
}

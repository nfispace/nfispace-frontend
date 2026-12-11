/**
 * Backend API request and response types. Originally generated from the backend's Swagger
 * spec and now maintained by hand: keep them in step with the API, and put types derived
 * from these in ./types.ts.
 */

export interface ActivityApiAPIGetActivityWithContractAddressResponse {
    activities?: ActivityServiceActivity[]
    pagination?: ActivityServiceGetActivityPagination
}

export interface ActivityServiceActivity {
    activity_id?: string
    currency?: string
    date?: number
    event_name?: ModelNftEvent
    from?: string
    is_expired?: boolean
    list_id?: string
    nft_id?: string
    nft_image?: string
    nft_name?: string
    offer_id?: string
    price?: number
    quantity?: number
    to?: string
    token_id?: string
    tx_hash?: string
}

interface ActivityServiceGetActivityPagination {
    currentPage?: number
    hasNextPage?: boolean
}

export interface AnnouncementApiAPIGetAnnouncementsResponse {
    items?: AnnouncementsServiceGetAnnouncementsResponse[]
}

export interface AnnouncementsServiceGetAnnouncementsResponse {
    button_link?: string
    button_name?: string
    description?: string
    head_description?: string
    id?: string
    image?: string
    language?: string
    title?: string
}

export interface AuthApiAPIGetAuthResponse {
    token?: string
}

export interface BannerServiceGetBannersResponse {
    animation?: string
    button_link?: string
    button_name?: string
    description?: string
    id?: string
    image?: string
    title?: string
}

export interface CollectionApiAPIGetCollectionListResponse {
    collections?: CollectionServiceCollection[]
    pagination?: CollectionApiGetCollectionListPagination
}

export interface CollectionApiAPISearchCollectionListResponse {
    collection?: CollectionServiceSearchCollectionResponse[]
}

interface CollectionApiGetCollectionListPagination {
    current_page?: number
    page_number?: number
    total?: number
}

interface CollectionServiceBestOffer {
    currency?: string
    price?: number
}

export interface CollectionServiceCollection {
    address?: string
    best_offer?: CollectionServiceBestOffer
    create_on?: number
    floor_price?: CollectionServiceFloorPrice
    image?: string
    is_official?: boolean
    listing?: number
    name?: string
    owner?: number
    royalty_fee?: number
    total_supply?: number
    volume?: CollectionServiceVolume
}

interface CollectionServiceFloorPrice {
    currency?: string
    price?: number
}

interface CollectionServiceSearchCollectionResponse {
    contract_address?: string
    image?: string
    is_official?: boolean
    name?: string
}

interface CollectionServiceVolume {
    currency?: string
    price?: number
}

export interface ConsentApiAPIGetProposalInfoByIdResponse {
    content?: string
    id?: string
    language?: string
    name?: string
    type?: string
    updated_at?: string
    version?: string
}

export interface ConsentApiAPIGetStatusByWalletResponse {
    is_accept?: boolean
    is_require_accept_first?: boolean
    proposal_id?: string
    wallet_address?: string
}

export interface ConsentApiAPIPostSubmitConsent {
    is_accept: boolean
    proposal_id: string
}

export interface CurrencyApiAPIGetCurrencyListResponse {
    currencies?: CurrencyApiResponseCurrency[]
}

export interface CurrencyApiResponseCurrency {
    contract_address?: string
    currency_image?: string
    currency_link?: string
    id?: string
    name?: string
    symbol?: string
}

export interface ListingApiAPICreateListingRequest {
    currency_id?: string
    end_time?: number
    market_version?: string
    nft_id?: string
    platform_fee?: number
    price?: number
    quantity?: number
    royalty_fee?: number
    signature?: string
    start_time?: number
}

export interface ListingApiAPIGetCartItemResponse {
    items?: ListingServiceCartListingResponsestruct[]
}

export interface ListingApiAPIGetListingResponse {
    lists?: ListingServiceListingResponse[]
    pagination?: ListingServiceGetListPagination
}

export interface ListingApiAPIPostBuyRequest {
    list_id?: string
    quantity?: number
}

interface ListingServiceCartListingResponsestruct {
    can_buy?: boolean
    collection_name?: string
    contract_address?: string
    currency?: string
    end_time?: number
    from?: string
    id?: string
    market_version?: string
    nft_id?: string
    nft_image?: string
    nft_name?: string
    nft_type?: string
    price?: number
    quantity?: number
    remain?: number
    start_time?: number
    token_id?: string
}

interface ListingServiceGetListPagination {
    current_page?: number
    page_number?: number
    total?: number
}

export interface ListingServiceListingResponse {
    contract_address?: string
    currency?: string
    end_time?: number
    from?: string
    id?: string
    market_version?: string
    nft_type?: string
    platform_fee?: number
    price?: number
    quantity?: number
    remain?: number
    royalty_fee?: number
    start_time?: number
    token_id?: string
}

export interface ModelBaseErrorData {
    error_code?: number
    error_id?: string
    error_message?: string
    error_suggestion?: any
}

enum ModelNftEvent {
    AllEvent = 'all',
    ExpiredEvent = 'expired',
    ListEvent = 'list',
    OffersEvent = 'offers',
    TransferEvent = 'transfer',
    SoldEvent = 'sold',
    CancelEvent = 'cancel',
    MintEvent = 'mint'
}

enum ModelTransactionStatus {
    Fail = 'fail',
    Success = 'success',
    Pending = 'pending'
}

export interface NftApiAPIGetNFTsResponse {
    nfts?: NftServiceNftResponse[]
    pagination?: NftServiceNftListPagination
}

export interface NftApiAPIGetNftCountResponse {
    /**
     * Total is exact up to listCountCap and the planner's estimate above it.
     * It is never omitted: an absent number and a genuine zero have to stay
     * distinguishable.
     */
    total?: number
}

export interface NftApiAPIGetOneNftResponse {
    best_offer?: number
    collection_name?: string
    description?: string
    detail?: NftServiceDetail
    id?: string
    image?: string
    is_listing?: boolean
    is_offer?: boolean
    is_official?: boolean
    listing_currency?: string
    listing_end_date?: number
    listing_price?: number
    listing_wallet_address?: string[]
    name?: string
    nft_ownerships?: NftServiceNftOwnership[]
    offer_currency?: string
    offer_price?: number
    owner_addresses?: string[]
    owner_listing?: NftServiceOwnerListing
    property?: any
    rarity?: string
    royalty_fee?: number
}

export interface NftApiAPIGetTotalAttribute {
    items?: NftServiceTotalAttribute[]
}

export interface NftApiAPISearchNftResponse {
    nfts?: NftServiceSearchNftResponse[]
}

export interface NftDropApiAPIGetDropDescriptionResponse {
    items?: NftDropServiceGetDropdescriptionList[]
    total?: number
}

export interface NftDropApiAPIGetNFTDropResponse {
    drop_event?: NftDropServiceNftDropResponse[]
}

export interface NftDropApiAPIGetWhitelistAddressResponse {
    items?: NftDropServiceWhitelistAddressData[]
    pagination?: SharePaginationResponse
}

export interface NftDropApiAPIPostSubmitMintRequest {
    drop_round_id?: string
    quantity?: number
    signature?: string
    timestamp?: number
}

export interface NftDropApiAPIPostSubmitMintResponse {
    tx_hash?: string
}

export interface NftDropServiceEventRoundResponse {
    end_time?: number
    is_limit?: boolean
    is_public_round?: boolean
    limit?: number
    minting_price?: NftDropServicePriceCurrency
    round_id?: string
    round_name?: string
    start_time?: number
}

interface NftDropServiceFee {
    fee?: number
    symbol?: string
}

export interface NftDropServiceGetDropdescriptionList {
    description?: string
    description_title?: string
    free_text_description?: string
    free_text_image?: string
    free_text_title?: string
    image?: NftDropServiceImageDescription
    showcase_image?: string[]
    social_link?: any
    terms?: string
    terms_title?: string
}

interface NftDropServiceImageDescription {
    alt?: string
    url?: string
}

export interface NftDropServiceNftDropResponse {
    amount?: number
    contract_address?: string
    drop_event_round?: NftDropServiceEventRoundResponse[]
    drop_name?: string
    end_time?: number
    id?: string
    image?: string
    minting_fee?: NftDropServiceFee
    remaining?: number
    start_time?: number
    type?: string
}

export interface NftDropServicePriceCurrency {
    price?: number
    symbol?: string
}

export interface NftDropServiceWhitelistAddressData {
    is_active?: boolean
    remaining?: number
    round_id?: string
    wallet_address?: string
}

export interface NftServiceDetail {
    contract_address?: string
    royalty_fee?: number
    supply?: number
    token_id?: string
    token_standard?: string
}

interface NftServiceListPrice {
    price?: number
    price_currency?: string
}

interface NftServiceListings {
    from?: string
    id?: string
    market_version?: string
    remain?: number
}

interface NftServiceNftListPagination {
    next_cursor?: string
}

interface NftServiceNftOwnership {
    quantity?: number
    wallet_address?: string
}

export interface NftServiceNftResponse {
    collection_name?: string
    contract_address?: string
    id?: string
    image?: string
    is_listing?: boolean
    is_official?: boolean
    last_sale?: NftServiceListPrice
    list_id?: string
    list_remain?: number
    listings?: NftServiceListings[]
    name?: string
    nft_content_type?: string
    nft_ownerships?: NftServiceNftOwnership[]
    price?: NftServiceListPrice
    quantity?: number
    rarity?: string
    royalty_fee?: number
    token_id?: string
    token_standard?: string
}

interface NftServiceOwnerListing {
    market_version?: string
    quantity?: number
    wallet_address?: string
}

interface NftServiceSearchNftResponse {
    contract_address?: string
    id?: string
    image?: string
    name?: string
    tokenId?: string
}

export interface NftServiceTotalAttribute {
    trait_type?: string
    values?: NftServiceValue[]
}

interface NftServiceValue {
    total?: number
    value?: string
}

export interface OfferApiAPIGetMyOfferResponse {
    offers?: OfferServiceOffer[]
    pagination?: SharePaginationResponse
}

export interface OfferApiAPIGetMyReceiveOfferResponse {
    offers?: OfferServiceReceiveOffer[]
    pagination?: SharePaginationResponse
}

export interface OfferApiAPIGetOfferResponse {
    offers?: OfferServiceOffer[]
    pagination?: SharePaginationResponse
}

export interface OfferServiceCurrency {
    price?: number
    symbol?: string
}

export interface OfferServiceOffer {
    contract_address?: string
    end_date?: number
    floor_price?: OfferServiceCurrency
    from?: string
    id: string
    is_enough_balance?: boolean
    market_version?: string
    nft_id?: string
    nft_image?: string
    nft_name?: string
    offer_price?: OfferServiceCurrency
    quantity?: number
    symbol?: string
    token_id?: string
}

export interface OfferServiceReceiveOffer {
    collection_name?: string
    contract_address?: string
    end_date?: number
    floor_price?: OfferServiceCurrency
    from?: string
    id: string
    is_enough_balance?: boolean
    market_version?: string
    nft_id?: string
    nft_image?: string
    nft_name?: string
    offer_price?: OfferServiceCurrency
    owner_nft_quantity?: number
    platform_fee?: number
    quantity?: number
    royalty_fee?: number
    symbol?: string
    token_id?: string
}

interface SharePaginationResponse {
    current_page?: number
    page_number?: number
    /**
     * Total is the size of the whole result, and PageNumber the number of
     * pages it makes.
     */
    total?: number
}

export interface SignatureApiAPIGetMultipleListingSignatureResponse {
    items?: SignatureServiceGetSignatureResponse[]
}

export interface SignatureApiAPIGetSignatureResponse {
    contract_address?: string
    from?: string
    listing_id?: string
    market_version?: string
    method?: string
    nft_type?: string
    offer_id?: string
    payload?: string
    signature?: string
    signature_id?: string
    status?: string
}

export interface SignatureServiceGetSignatureResponse {
    contract_address?: string
    from?: string
    listing_id?: string
    market_version?: string
    method?: string
    nft_type?: string
    offer_id?: string
    payload?: string
    signature?: string
    signature_id?: string
    status?: string
}

export interface TransactionApiAPIGetTransactionStatusResponse {
    status?: ModelTransactionStatus
    tx_hash?: string
}

export interface WalletApiAPISearchWalletResponse {
    wallets?: WalletServiceSearchWalletResponse[]
}

interface WalletServiceSearchWalletResponse {
    wallet_address?: string
}

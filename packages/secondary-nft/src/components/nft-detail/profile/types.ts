export interface IProfileWordings {
    share: string
    ownerBy: string
    price: string
    buyNow: string
    tooltip: string
    makeOffer: string
    listing: string
    acceptOffer: string
    cancelListing: string
    transfer: string
    owned: string
    sell: string
    buy: string
    bestOffer: string
    cartDisabled: string
    tooltipCart: string
}

/** On ERC-1155 the owner can switch the card between selling their copies and buying more. */
export type ProfileMode = 'buy' | 'sell'

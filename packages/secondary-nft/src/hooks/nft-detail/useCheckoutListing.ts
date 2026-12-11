import { useState } from 'react'
import { useSelector } from 'react-redux'

import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { ListingServiceListingResponse } from '@services/secondary/data-contracts'

import { pickBuyableListing } from './nftDetailHelpers'

/**
 * The listing the checkout modal will buy. Its `remain` field holds the quantity to buy, not the
 * quantity left on the listing.
 */
export const useCheckoutListing = () => {
    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const [currentListingForBuy, setCurrentListingForBuy] = useState<ListingServiceListingResponse>(undefined)
    // Quantity from the page-level stepper. Tracked apart from currentListingForBuy.remain because a
    // row-level Buy overwrites that with the row's own remain.
    const [buyQuantity, setBuyQuantity] = useState<number>(1)

    const selectCheapestBuyable = (lists: ListingServiceListingResponse[]) => {
        setCurrentListingForBuy({ ...pickBuyableListing(lists, walletAddress), remain: 1 })
    }

    const changeBuyQuantity = (value: number) => {
        setBuyQuantity(value)
        setCurrentListingForBuy((listing) => ({ ...listing, remain: value }))
    }

    return { currentListingForBuy, setCurrentListingForBuy, buyQuantity, selectCheapestBuyable, changeBuyQuantity }
}

export type CheckoutListing = ReturnType<typeof useCheckoutListing>

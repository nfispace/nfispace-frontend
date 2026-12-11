import { useState } from 'react'

import { ListingServiceListingResponse, OfferServiceOffer } from '@services/secondary/data-contracts'

import { IListingBuyRequest } from './swr-api/listingApi'

export const useCurrentFlow = () => {
    const [currentFlow, setCurrentFlow] = useState<
        | 'flowBuy'
        | 'flowListing'
        | 'flowEditListing'
        | 'flowOffer'
        | 'flowCancelListing'
        | 'flowTransfer'
        | 'flowAccept'
        | undefined
    >(undefined)

    return { currentFlow, setCurrentFlow }
}

export interface IUseBuyNftProps {
    nftType: '721' | '1155'
    process:
        | 'checkout' // Note : open modal checkout nft
        | 'blockConfirmation' // Note : post api transfer data by tokenId , open waiting modal
        | 'loading'
        | 'checkoutSuccessful' // Note : open checkout success modal
        | 'error' // Note : open error modal
    isVisibleModal?: boolean
    payload?: IListingBuyRequest // Note : new data
    txHash?: string
    payWithNative?: boolean // Note : pay with the native token via SpacePortNativeRouter (wrapped-native-priced listings only)
    errorMessage?: {
        title: string
        message: string
    }
}

export const useBuyNft = () => {
    const [flowBuy, setFlowBuy] = useState<IUseBuyNftProps>()
    return { flowBuy, setFlowBuy }
}

export interface IUseListingNftProps {
    nftType: '721' | '1155'
    process:
        | 'listing' // Note : open modal listing nft
        | 'blockConfirmation' // Note : post api transfer data by tokenId , open waiting modal
        | 'loading'
        | 'listingSuccessful' // Note : open listing success modal
        | 'error' // Note : open error modal
    isVisibleModal?: boolean
    payload?: {
        price: number
        currency: { address: string; id: string }
        quantity: number
        date: { dateStr: string; unix: string; type?: string; value?: number }
    }
    errorMessage?: {
        title: string
        message: string
    }
}
export const useListingNft = () => {
    const [flowListing, setFlowListing] = useState<IUseListingNftProps>()
    return { flowListing, setFlowListing }
}

export const useCancelListingNft = () => {
    const [flowCancelListing, setflowCancelListing] = useState<{
        nftType: '721' | '1155'
        process:
            | 'cancel' // Note : open modal cancel nft
            | 'blockConfirmation' // Note : post api transfer data by tokenId , open waiting modal
            | 'loading'
            | 'cancelSuccessful' // Note : open cancel success modal
            | 'error' // Note : open error modal
        isVisibleModal?: boolean
        payload?: {}
        cancelItem?: ListingServiceListingResponse
        errorMessage?: {
            title: string
            message: string
        }
    }>()
    return { flowCancelListing, setflowCancelListing }
}

export interface IUseOfferNft {
    nftType: '721' | '1155'
    process:
        | 'offer' // Note : open modal offer nft
        | 'blockConfirmation' // Note : post api transfer data by tokenId , open waiting modal
        | 'loading'
        | 'offerSuccessful' // Note : open offer success modal
        | 'error' // Note : open error modal
    isVisibleModal?: boolean
    payload?: {
        wallet_type: string
        currency_id: string
        end_time: number
        market_version?: string
        nft_id: string
        price: number
        quantity: number
        signature?: string
        start_time: number
    }
    errorMessage?: {
        title: string
        message: string
    }
}
export const useOfferNft = () => {
    const [flowOffer, setFlowOffer] = useState<IUseOfferNft>()
    return { flowOffer, setFlowOffer }
}

export const useTransferNft = () => {
    const [flowTransfer, setFlowTransfer] = useState<{
        nftType: '721' | '1155'
        process:
            | 'transfer' // Note : open modal transfer Nft
            | 'blockConfirmation' // Note : post api transfer data by tokenId , open waiting modal
            | 'loading'
            | 'transferSuccessful' // Note : open transfer success modal
            | 'error' // Note : open error modal
        isVisibleModal?: boolean
        payload?: {
            nftContractAddress: string
            to: string
            tokenId: string
            amount: number
            type: string
        }
        txHash?: string
        errorMessage?: {
            title: string
            message: string
        }
    }>()

    return { flowTransfer, setFlowTransfer }
}

interface IUseAcceptOfferPayload {
    offerMessage: {
        owner: string
        nftType: string
        nftTokenAddress: string
        nftTokenId: string
        amount: string
        kap20TokenAddress: string
        price: string
        startTime: string
        endTime: string
    }
    signature: string
    acceptAmount: string //Note case 1155 only
}
export const useAcceptNft = () => {
    const [flowAccept, setFlowAccept] = useState<{
        nftType: '721' | '1155'
        process:
            | 'accept' // Note : open modal accept Nft
            | 'blockConfirmation' // Note : post api accept data by tokenId , open waiting modal
            | 'loading'
            | 'acceptSuccessful' // Note : open accept success modal
            | 'error' // Note : open error modal
        isVisibleModal?: boolean
        payload?: IUseAcceptOfferPayload
        currentAcceptOffer?: OfferServiceOffer
        txHash: string
        errorMessage?: {
            title: string
            message: string
        }
    }>()

    return { flowAccept, setFlowAccept }
}

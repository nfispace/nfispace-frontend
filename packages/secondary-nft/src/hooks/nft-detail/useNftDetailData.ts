import startCase from 'lodash/startCase'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useSelector } from 'react-redux'

import { ITableSort } from '@marketplace/secondary-nft-uikit/src/components/organisms/MainTable/MainTable'

import { IDetailData } from '@components/nft-detail/Detail'
import { useGetfeePercentByTokenAddressContract } from '@hooks/contract/platform-fee/usePlatformFeeContract'
import { useCurrencyList } from '@hooks/swr-api/currencyApi'
import { IReqGetNftListing, useListingList, useNftActivity, useNftDetail } from '@hooks/swr-api/nftApi'
import { INftOfferListParams, useNftHighestOffer, useNftOffers } from '@hooks/swr-api/offerApi'
import useGetNativeBalance from '@hooks/useGetNativeBalance'
import useGetUserMultiCurrencyBalance from '@hooks/useGetUserMultiCurrencyBalance'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { useCartContext } from '@contexts/CartContext'
import { ListingApiAPIGetListingResponse, ListingServiceListingResponse } from '@services/secondary/data-contracts'

import { NftDetail, isSameAddress, pickBuyableListing } from './nftDetailHelpers'

const PAGE_SIZE = 5

const toNameValueRows = (record?: object): IDetailData[] => {
    if (!record) return []
    return Object.entries(record).map(([key, value], index) => ({
        id: index + 1,
        name: startCase(key),
        value
    }))
}

interface IUseNftDetailDataParams {
    nftTokenId: string
    metaData: NftDetail
    listingList: ListingApiAPIGetListingResponse
    /** Called with the first page of listings (cheapest first) whenever it loads or changes. */
    onListingsLoaded: (lists: ListingServiceListingResponse[]) => void
}

/** Loads everything the NFT detail page shows and exposes paging, sorting and refresh helpers. */
export const useNftDetailData = ({ nftTokenId, metaData, listingList, onListingsLoaded }: IUseNftDetailDataParams) => {
    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const { setErrorCallback } = useCartContext()

    const [listingQuery, setListingQuery] = useState<IReqGetNftListing>({
        limit: PAGE_SIZE,
        nft_id: nftTokenId,
        page: 1,
        sort: 'asc',
        order_by: 'price'
    })
    const [historyPage, setHistoryPage] = useState(1)
    const [offerQuery, setOfferQuery] = useState<INftOfferListParams>({
        limit: PAGE_SIZE,
        nft_id: nftTokenId,
        page: 1,
        order_by: 'price',
        sort: 'desc'
    })
    const [isRefreshing, setIsRefreshing] = useState(false)

    const paged = { keepPreviousData: true }
    const detail = useNftDetail(nftTokenId, { fallbackData: metaData, revalidateOnReconnect: false })
    const listings = useListingList(listingQuery, paged)
    // The cheapest page in full rather than one record, so our own listings can be skipped
    const firstListings = useListingList({ limit: PAGE_SIZE, nft_id: nftTokenId, page: 1, sort: 'asc', order_by: 'price' })
    const ownerListings = useListingList(
        walletAddress
            ? { limit: PAGE_SIZE, nft_id: nftTokenId, page: 1, sort: 'asc', order_by: 'price', wallet_address: walletAddress }
            : null
    )
    const history = useNftActivity({ limit: PAGE_SIZE, nft_id: nftTokenId, page: historyPage }, paged)
    const offers = useNftOffers(offerQuery, paged)
    const highestOffer = useNftHighestOffer(nftTokenId)
    const { data: currencyList } = useCurrencyList()
    const { data: platformFee, onRequest: onRequestGetPlatformFee } = useGetfeePercentByTokenAddressContract()
    const { multiCurrencyBalance, mutateMultiCurrencyUserBalance } = useGetUserMultiCurrencyBalance()
    const { nativeBalance, refetch: refetchNativeBalance } = useGetNativeBalance(walletAddress)

    const nftDetail = detail.data || metaData
    const bestOffer = highestOffer.data?.offers?.[0]
    const isLoading = isRefreshing || firstListings.isLoading || highestOffer.isLoading || offers.isLoading

    useEffect(() => {
        onRequestGetPlatformFee({ address: nftDetail?.detail?.contract_address })
    }, [])

    useEffect(() => {
        if (firstListings.data?.lists?.length > 0) {
            onListingsLoaded(firstListings.data.lists)
        }
    }, [firstListings.data])

    /** Re-reads everything a transaction can change. */
    const refreshData = async () => {
        setIsRefreshing(true)
        try {
            const [firstPage] = await Promise.all([
                firstListings.mutate(),
                listings.mutate(),
                history.mutate(),
                offers.mutate(),
                highestOffer.mutate(),
                detail.mutate(),
                ownerListings.mutate(),
                onRequestGetPlatformFee({ address: nftDetail?.detail?.contract_address }),
                walletAddress ? mutateMultiCurrencyUserBalance() : undefined
            ])
            if (firstPage?.lists?.length > 0) {
                onListingsLoaded(firstPage.lists)
            }
        } finally {
            setIsRefreshing(false)
        }
    }

    // The cart calls this after a failed checkout. Through a ref, so it always refreshes the
    // pages on screen now rather than the ones on screen when the page mounted.
    const refreshDataRef = useRef(refreshData)
    refreshDataRef.current = refreshData
    useEffect(() => {
        setErrorCallback(() => refreshDataRef.current())
    }, [])

    const ownerNftQuantity = useMemo(() => {
        return nftDetail?.nft_ownerships?.find((ownership) => isSameAddress(ownership?.wallet_address, walletAddress))?.quantity
    }, [nftDetail, walletAddress])

    const details = useMemo(() => toNameValueRows(nftDetail?.detail), [nftDetail])
    const properties = useMemo(() => toNameValueRows(nftDetail?.property), [nftDetail])

    const ownerListing = ownerListings.data?.lists?.[0]

    const lowestPriceListingList = useMemo(() => {
        return firstListings.data?.lists?.length ? firstListings.data.lists : listingList?.lists
    }, [listingList, firstListings.data])

    /** Cheapest listing overall, for display only. */
    const lowestPriceListing = lowestPriceListingList?.[0]

    /** Cheapest listing we are allowed to buy. */
    const defaultListing = useMemo(
        () => pickBuyableListing(lowestPriceListingList, walletAddress),
        [lowestPriceListingList, walletAddress]
    )

    const isOwner = nftDetail?.owner_addresses?.includes(walletAddress?.toLowerCase())

    const getCurrencyContract = (idOrSymbol: string) => {
        return currencyList?.find(
            (currency) => currency?.id === idOrSymbol || currency?.symbol?.toLowerCase() === idOrSymbol?.toLowerCase()
        )?.contract_address
    }

    const changeListingPage = (page: number) => {
        setListingQuery((query) => ({ ...query, page }))
    }

    const sortListings = (sort: ITableSort) => {
        setListingQuery((query) => ({
            ...query,
            page: 1,
            order_by: sort?.sortDirection !== undefined ? (sort?.sortBy as IReqGetNftListing['order_by']) : undefined,
            sort: sort?.sortDirection !== undefined ? (sort?.sortDirection as IReqGetNftListing['sort']) : undefined
        }))
    }

    const changeHistoryPage = (page: number) => {
        setHistoryPage(page)
    }

    const changeOfferPage = (page: number) => {
        setOfferQuery({ limit: PAGE_SIZE, nft_id: nftTokenId, page, order_by: 'price', sort: 'desc' })
    }

    const sortOffers = (sort: ITableSort) => {
        setOfferQuery({
            limit: PAGE_SIZE,
            nft_id: nftTokenId,
            page: 1,
            order_by: sort?.sortBy === 'usd' ? 'price' : (sort?.sortBy as INftOfferListParams['order_by']),
            sort: sort?.sortDirection as INftOfferListParams['sort']
        })
    }

    return {
        nftDetail,
        isLoading,
        isOwner,
        ownerNftQuantity,
        details,
        properties,
        ownerListing,
        lowestPriceListing,
        defaultListing,
        bestOffer,
        currencyList,
        platformFee,
        getCurrencyContract,
        refreshData,
        balances: {
            multiCurrencyBalance,
            nativeBalance,
            refreshTokenBalances: mutateMultiCurrencyUserBalance,
            refetchNativeBalance
        },
        listings: {
            data: listings.data || listingList,
            loading: listings.isLoading,
            changePage: changeListingPage,
            sort: sortListings
        },
        history: {
            data: history.data,
            loading: history.isLoading,
            changePage: changeHistoryPage
        },
        offers: {
            data: offers.data,
            loading: offers.isLoading,
            hasOffers: offers.data?.offers?.length > 0,
            changePage: changeOfferPage,
            sort: sortOffers
        }
    }
}

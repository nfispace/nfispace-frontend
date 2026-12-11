import { GetServerSideProps } from 'next'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

import {
    ListingApiAPIGetListingResponse,
    NftApiAPIGetOneNftResponse
} from '@services/secondary/data-contracts'
import { INftDescription } from '@components/nft-detail/Description'
import AcceptOfferModals from '@components/nft-detail/modals/AcceptOfferModals'
import CancelListingModals from '@components/nft-detail/modals/CancelListingModals'
import CheckoutModals from '@components/nft-detail/modals/CheckoutModals'
import FlowStatusModals from '@components/nft-detail/modals/FlowStatusModals'
import ListingModals from '@components/nft-detail/modals/ListingModals'
import OfferModals from '@components/nft-detail/modals/OfferModals'
import ShareNftModal from '@components/nft-detail/modals/ShareNftModal'
import TransferModals from '@components/nft-detail/modals/TransferModals'
import { useAcceptOfferFlow } from '@hooks/nft-detail/useAcceptOfferFlow'
import { useBuyFlow } from '@hooks/nft-detail/useBuyFlow'
import { useCancelListingFlow } from '@hooks/nft-detail/useCancelListingFlow'
import { useCheckoutListing } from '@hooks/nft-detail/useCheckoutListing'
import { useListingFlow } from '@hooks/nft-detail/useListingFlow'
import { useMakeOfferFlow } from '@hooks/nft-detail/useMakeOfferFlow'
import { useNftDetailData } from '@hooks/nft-detail/useNftDetailData'
import { useRequireLogin } from '@hooks/nft-detail/useRequireLogin'
import { useTransferFlow } from '@hooks/nft-detail/useTransferFlow'
import { useCurrentFlow } from '@hooks/useNftFlow'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { api, ApiError } from '@lib/api'
import { env } from '@lib/env'

const Layout = dynamic(() => import('@components/Layout'))
const SectionHead = dynamic(() => import('@components/section/SectionHead'))
const MetaData = dynamic(() => import('@components/nft-detail/MetaData'))
const NftProfileSection = dynamic(() => import('@components/nft-detail/NftProfileSection'))
const NftListing = dynamic(() => import('@components/nft-detail/NftListing'))
const NftHistory = dynamic(() => import('@components/nft-detail/NftHistory'))
const NftOffer = dynamic(() => import('@components/nft-detail/NftOffer'))
const Properties = dynamic(() => import('@components/nft-detail/Properties'))
const Detail = dynamic(() => import('@components/nft-detail/Detail'))
const ChevronLeftIcon = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ChevronLeftIcon/ChevronLeftIcon')
)

interface INftDetailProps {
    locale: string
    nftTokenId: string
    metaData: NftApiAPIGetOneNftResponse
    listingList: ListingApiAPIGetListingResponse
}

const NftDetail = ({ metaData, nftTokenId, listingList }: INftDetailProps) => {
    const router = useRouter()
    const { t } = useTranslation()
    const { walletAddress, isLoggedIn } = useSelector(appSelectorAuthenicationData)
    const requireLogin = useRequireLogin()
    const { currentFlow, setCurrentFlow } = useCurrentFlow()
    const [visibleShareModal, setVisibleShareModal] = useState(false)

    const checkout = useCheckoutListing()
    const data = useNftDetailData({
        nftTokenId,
        metaData,
        listingList,
        onListingsLoaded: checkout.selectCheapestBuyable
    })
    const { nftDetail, balances, ownerListing, ownerNftQuantity, isOwner } = data

    const flowParams = { nftDetail, refreshData: data.refreshData, currentFlow, setCurrentFlow }
    const buy = useBuyFlow({
        ...flowParams,
        checkout,
        defaultListing: data.defaultListing,
        getCurrencyContract: data.getCurrencyContract,
        refreshTokenBalances: balances.refreshTokenBalances,
        refetchNativeBalance: balances.refetchNativeBalance
    })
    const offer = useMakeOfferFlow({
        ...flowParams,
        getCurrencyContract: data.getCurrencyContract,
        refreshTokenBalances: balances.refreshTokenBalances
    })
    const accept = useAcceptOfferFlow({ ...flowParams, bestOffer: data.bestOffer })
    const listing = useListingFlow({ ...flowParams, platformFee: data.platformFee })
    const cancelListing = useCancelListingFlow({ ...flowParams, ownerListing })
    const transfer = useTransferFlow({ ...flowParams, isOwner, ownerNftQuantity, ownerListing })

    useEffect(() => {
        const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
        router.events.on('routeChangeComplete', scrollToTop)
        return () => router.events.off('routeChangeComplete', scrollToTop)
    }, [router.events])

    const detailPrivilege = `${env.EXPLORER_URL}/token/${nftDetail?.detail?.contract_address}/instance/${nftDetail?.detail?.token_id}`

    return (
        <>
            <SectionHead
                description={`Explore the world of ${metaData?.name}, a digital collectible that combines art, creativity, and blockchain technology. you can own forever. Join the future of digital ownership today.`}
                og={{ image: metaData?.image }}
                title={`${metaData?.name} - ${metaData?.collection_name}  | NFISpace`}
            />
            <Layout className={'mobile:pl-4 tablet:pl-6'}>
                <div aria-label='back button' className='desktop:px-0 mb-6 px-4'>
                    <div
                        className='text-colors-text-primary flex w-fit items-center justify-start gap-1 hover:cursor-pointer'
                        onClick={() => router.back()}
                    >
                        <ChevronLeftIcon color='var(--colors-text-primary)' />
                        <p className='typo-h4-semi'>{t('secondary:COMMON_BACK')}</p>
                    </div>
                </div>
                <div className='mobile:p-0 desktop:grid-cols-3 desktop:mt-0 largeDesktop:grid-cols-3 largeDesktop:mt-0 desktop:px-0 -mt-4 grid grid-cols-1 gap-4 px-4'>
                    <div className='desktop:col-span-1 desktop:gap-4 flex flex-col'>
                        <MetaData
                            // The API sends description as a plain string, so MetaData's title and
                            // description fields read as undefined here. Kept as is to avoid a UI change.
                            description={nftDetail?.description as unknown as INftDescription}
                            detailIpfs={nftDetail?.image}
                            detailPrivilege={detailPrivilege}
                            details={data.details}
                            image={nftDetail?.image}
                            imageType={'IMAGE'}
                            properties={data.properties}
                            storeContractAddress={nftDetail?.detail?.contract_address}
                        />
                    </div>

                    <div className='desktop:col-span-2 flex flex-col gap-4'>
                        <NftProfileSection
                            bestOffer={data.bestOffer}
                            checkoutListing={checkout.currentListingForBuy}
                            defaultListing={data.defaultListing}
                            hasOffers={data.offers.hasOffers}
                            isOwner={isOwner}
                            loading={data.isLoading}
                            lowestPriceListing={data.lowestPriceListing}
                            nftDetail={nftDetail}
                            onAcceptOffer={requireLogin(accept.openBestOffer)}
                            onBuyNow={requireLogin(buy.openCheckout)}
                            onCancelListing={requireLogin(cancelListing.open)}
                            onChangeBuyQuantity={checkout.changeBuyQuantity}
                            onListing={requireLogin(listing.open)}
                            onMakeOffer={requireLogin(offer.open)}
                            onShare={() => setVisibleShareModal(true)}
                            onTransfer={transfer.open}
                            ownerListing={ownerListing}
                            ownerNftQuantity={ownerNftQuantity}
                        />
                        {metaData?.detail?.token_standard === 'kap1155' && (
                            <NftListing
                                key='nft-listing'
                                loading={data.listings.loading}
                                nftListingData={data.listings.data}
                                onChangePage={data.listings.changePage}
                                onClickBuy={buy.openCheckoutFor}
                                onSingleSort={data.listings.sort}
                                ownerAddress={walletAddress}
                            />
                        )}
                        <NftHistory
                            loading={data.history.loading}
                            nftHistoryData={data.history.data}
                            onChangePage={data.history.changePage}
                            ownerAddress={walletAddress}
                        />
                        <NftOffer
                            isShowOfferButton={isLoggedIn && isOwner}
                            loading={data.offers.loading}
                            offerList={data.offers.data}
                            onChangePage={data.offers.changePage}
                            onClickAccept={requireLogin(accept.openOffer)}
                            onSingleSort={data.offers.sort}
                            ownerQuantity={ownerNftQuantity}
                            walletAddress={walletAddress}
                        />
                        <div className='desktop:hidden'>
                            <Properties items={data.properties} />
                        </div>
                        <div className='desktop:hidden'>
                            <Detail
                                ipfs={nftDetail?.image}
                                items={data.details}
                                privilege={detailPrivilege}
                                storeContractAddress={nftDetail?.detail?.contract_address}
                            />
                        </div>
                    </div>
                </div>

                <OfferModals
                    currencyList={data.currencyList}
                    nftDetail={nftDetail}
                    offer={offer}
                    onSubmit={requireLogin(offer.submitOffer)}
                    ownerNftQuantity={ownerNftQuantity}
                    userBalance={balances.multiCurrencyBalance}
                />
                <TransferModals
                    nftDetail={nftDetail}
                    onSubmit={requireLogin(transfer.transfer)}
                    ownerListing={ownerListing}
                    ownerNftQuantity={ownerNftQuantity}
                    transfer={transfer}
                />
                <ListingModals
                    currencyList={data.currencyList}
                    listing={listing}
                    nftDetail={nftDetail}
                    onSubmit={requireLogin(listing.submitListing)}
                    ownerNftQuantity={ownerNftQuantity}
                    platformFee={data.platformFee}
                />
                <AcceptOfferModals
                    accept={accept}
                    nftDetail={nftDetail}
                    ownerNftQuantity={ownerNftQuantity}
                    platformFee={data.platformFee}
                />
                <CheckoutModals
                    buy={buy}
                    nativeBalance={balances.nativeBalance}
                    nftDetail={nftDetail}
                    onBuy={requireLogin(buy.buyIfWeb3Wallet)}
                    tokenBalances={balances.multiCurrencyBalance}
                />
                <CancelListingModals cancelListing={cancelListing} nftDetail={nftDetail} ownerListing={ownerListing} />
                <ShareNftModal onClose={() => setVisibleShareModal(false)} visible={visibleShareModal} />
                <FlowStatusModals
                    currentFlow={currentFlow}
                    flows={{
                        flowTransfer: { state: transfer.flowTransfer, closeError: () => transfer.closeModal('error') },
                        flowOffer: { state: offer.flowOffer, closeError: () => offer.closeModal('error') },
                        flowAccept: { state: accept.flowAccept, closeError: () => accept.closeModal('error') },
                        flowListing: { state: listing.flowListing, closeError: () => listing.closeModal('error') },
                        flowCancelListing: {
                            state: cancelListing.flowCancelListing,
                            closeError: () => cancelListing.closeModal('error')
                        },
                        flowBuy: { state: buy.flowBuy, closeError: () => buy.closeModal('error') }
                    }}
                    onErrorClose={data.refreshData}
                />
            </Layout>
        </>
    )
}

export const getServerSideProps: GetServerSideProps<INftDetailProps, { tokenId: string }> = async ({ locale, params }) => {
    const nftTokenId = params.tokenId

    try {
        const [metaData, listingList] = await Promise.all([
            api.get<NftApiAPIGetOneNftResponse>(`/nft/${nftTokenId}`, { auth: false }),
            api.get<ListingApiAPIGetListingResponse>('/listing/list', {
                auth: false,
                query: { nft_id: nftTokenId, limit: 5, page: 1, order_by: 'price', sort: 'asc' }
            })
        ])

        if (!metaData?.id) return { notFound: true }

        return { props: { locale, nftTokenId, metaData, listingList } }
    } catch (error) {
        // An unknown token is a 404; anything else is a backend failure and renders the 500 page.
        if (error instanceof ApiError && error.status === 404) return { notFound: true }
        throw error
    }
}

export default NftDetail

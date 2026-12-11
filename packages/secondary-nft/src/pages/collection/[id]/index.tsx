import { GetServerSidePropsContext, NextPage } from 'next'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'

import {
    CollectionApiAPIGetCollectionListResponse,
    CurrencyApiAPIGetCurrencyListResponse,
    CurrencyApiResponseCurrency,
    NftDropApiAPIGetDropDescriptionResponse,
    NftDropApiAPIGetNFTDropResponse,
    NftDropServiceNftDropResponse,
    type CollectionServiceCollection
} from '@services/secondary/data-contracts'
import CollectionProfile from '@components/collection-detail/CollectionProfile'
import useAddToast from '@hooks/useAddToast'
import useScreenSizeTailwind from '@hooks/useScreenSizeTailwind'
import { setDropStatus } from '@redux/slice/nft-drop/nftDropSlice'
import { hideText } from '@utils/hideText'
import { mappingCurrency } from '@utils/mappingCurrency'
import { formatDropEventRound } from '@utils/nft-drop-helpers'
import { safeSetTimeout } from '@utils/safe-timeout'
import statNumber from '@utils/statNumber'
import { api, orFallback } from '@lib/api'
import { CHAIN_NAME } from '@constants/chain'
// import Layout from '@components/Layout'

const ActivityTab = dynamic(() => import('@components/collection-detail/ActivityTab'))
const OverviewTab = dynamic(() => import('@components/collection-detail/OverviewTab'))
const ItemsTab = dynamic(() => import('@components/collection-detail/ItemsTab'))
const Layout = dynamic(() => import('@components/Layout'))
const ButtonGroup = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/ButtonGroup/ButtonGroup'))
const ShareModal = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/ShareModal/ShareModal'), {
    ssr: false
})

const SectionHead = dynamic(() => import('@components/section/SectionHead'))

interface IItem {
    key: string
}

interface ICollectionPageProps {
    locale: string
    statusList: IItem[]
    metaData: CollectionServiceCollection
    currencyListData: CurrencyApiResponseCurrency[]
    nftDropDescriptionData: NftDropApiAPIGetDropDescriptionResponse
    nftDropEventData: NftDropServiceNftDropResponse
}


const CollectionDetailPage: NextPage<ICollectionPageProps> = ({
    metaData,
    currencyListData,
    nftDropDescriptionData,
    nftDropEventData
}) => {
    const { t } = useTranslation()
    const router = useRouter()
    const dispatch = useDispatch()
    const hasOverview = nftDropDescriptionData?.total > 0

    const onSetDropStatus = () => {
        const formattedDropEventList = {
            ...nftDropEventData,
            drop_event_round: formatDropEventRound(nftDropEventData?.drop_event_round)
        }
        const currentTime = Math.floor(Date?.now() / 1000)
        const startTime = formattedDropEventList?.drop_event_round?.[0]?.start_time
        const endTime = formattedDropEventList?.drop_event_round?.[formattedDropEventList?.drop_event_round?.length - 1]?.end_time
        const duration1 = (startTime - currentTime) * 1000

        if (formattedDropEventList?.remaining < 1) {
            dispatch(setDropStatus('SOLD_OUT'))
        } else {
            if (endTime) {
                const duration2 = (endTime - currentTime) * 1000

                if (currentTime < startTime) {
                    dispatch(setDropStatus('UPCOMING'))

                    if (endTime || startTime)
                        safeSetTimeout(() => {
                            dispatch(setDropStatus('MINTING_NOW'))
                        }, duration1)
                    safeSetTimeout(() => {
                        dispatch(setDropStatus('MINT_ENDED'))
                    }, duration2)
                } else if (currentTime >= startTime && currentTime < endTime) {
                    dispatch(setDropStatus('MINTING_NOW'))
                    safeSetTimeout(() => {
                        dispatch(setDropStatus('MINT_ENDED'))
                    }, duration2)
                } else if (currentTime >= startTime && currentTime >= endTime) {
                    dispatch(setDropStatus('MINT_ENDED'))
                }
            } else {
                if (currentTime < startTime) {
                    dispatch(setDropStatus('UPCOMING'))
                    safeSetTimeout(() => {
                        dispatch(setDropStatus('MINTING_NOW'))
                    }, duration1)
                } else if (currentTime >= startTime) {
                    dispatch(setDropStatus('MINTING_NOW'))
                }
            }
        }
    }

    useEffect(() => {
        onSetDropStatus()
    }, [])

    const TABS_LIST = useMemo(() => {
        const res = [
            { name: t('secondary:COMMON_ITEMS'), key: 'items' },
            { name: t('secondary:COMMON_ACTIVITY'), key: 'activity' }
        ]

        if (hasOverview) {
            res?.unshift({ name: t('secondary:COMMON_OVERVIEW'), key: 'overview' })
        }

        return res
    }, [])

    const QUERY_TAB = String(router?.query?.tab || TABS_LIST[0]?.key)

    const [isShare, setShare] = useState<boolean>()

    const [activeTab, setActiveTab] = useState<IItem>({ key: QUERY_TAB })

    const handleChangeTab = (e: { name: string; key: string }) => {
        let query = {
            tab: e?.key
        }

        router.push(
            {
                pathname: `/collection/${metaData?.address}`,
                query
            },
            undefined,
            { shallow: true }
        )

        e && setActiveTab({ key: e?.key })
    }

    // Noted : the tab lives in the URL, so Back has to move it. The page no longer
    // remounts on a query change, which is what used to re-seed this from the query.
    useEffect(() => {
        if (QUERY_TAB !== activeTab?.key) {
            setActiveTab({ key: QUERY_TAB })
        }
    }, [QUERY_TAB])

    //Note : set meta tag
    const metaTag = {
        title: `${metaData?.name} - Collection detail | NFISpace`,
        description: `NFISpace is secondary marketplace for NFTs and crypto collectibles. explore, buy, offers, transfer NFTs using on ${CHAIN_NAME}!.`,
        image: `${metaData?.image}`
    }

    const origin = typeof window !== 'undefined' && window.location.origin ? window.location.origin : ''

    const addToast = useAddToast()

    const screenSize = useScreenSizeTailwind()

    const verifyIconSize = useMemo(() => {
        return screenSize === 'mobile' ? 16 : 24
    }, [screenSize])

    const lastScrollKey = useRef<string>()

    useEffect(() => {
        // Noted : a tab or a different collection is a real move and belongs at the
        // top. Paging is not -- ItemsTab replaces the URL in place to keep ?page=
        // restorable, and jumping to the top there fights the grid's own scroll.
        const scrollKeyOf = (url: string) => {
            const parsed = new URL(url, window.location.origin)
            return `${parsed.pathname}:${parsed.searchParams.get('tab') || ''}`
        }

        lastScrollKey.current = scrollKeyOf(router.asPath)

        const handleRouteChange = (url: string) => {
            const key = scrollKeyOf(url)
            if (key === lastScrollKey.current) return
            lastScrollKey.current = key

            window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'smooth'
            })
        }

        router.events.on('routeChangeComplete', handleRouteChange)

        // If the component is unmounted, unsubscribe from the event
        return () => {
            router.events.off('routeChangeComplete', handleRouteChange)
        }
    }, [router.events])

    return (
        <>
            {/* Note : seo tag */}
            <SectionHead description={metaTag?.description} og={{ image: metaTag?.image }} title={metaTag?.title} />

            <Layout className='max-w-[1440px]'>
                <div className='mobile:px-0 tablet:px-0 flex h-full w-full flex-col items-center justify-start px-0'>
                    <CollectionProfile
                        address={metaData?.address}
                        bestOffer={{
                            value: metaData?.best_offer ? statNumber(metaData?.best_offer?.price)?.toString() : undefined,
                            currency: mappingCurrency(metaData?.best_offer?.currency)
                        }}
                        collectionSrc={metaData?.image}
                        collectionSrcType={'IMAGE'}
                        createdOn={metaData?.create_on * 1000}
                        floor={{
                            value: metaData?.floor_price ? statNumber(metaData?.floor_price?.price) : undefined,
                            currency: mappingCurrency(metaData?.floor_price?.currency)
                        }}
                        hasOverview={hasOverview}
                        isVerify={metaData?.is_official}
                        listing={metaData?.listing}
                        name={metaData?.name}
                        onClickAddress={() => {
                            router.reload()
                        }}
                        onClickShare={() => {
                            setShare(true)
                        }}
                        onCopy={async (address) => {
                            await navigator.clipboard.writeText(address)
                            addToast({
                                context: `${t('secondary:COMMON_COPIED')} ${hideText(address)}`,
                                type: 'success'
                            })
                        }}
                        ownerUnique={metaData?.owner}
                        royaltyFee={metaData?.royalty_fee}
                        totalSupply={metaData?.total_supply}
                        verifyIconSize={verifyIconSize}
                        volume={{
                            value: metaData?.volume ? statNumber(metaData?.volume?.price)?.toString() : undefined,
                            currency: mappingCurrency(metaData?.volume?.currency)
                        }}
                        wordings={{
                            address: t('secondary:COMMON_ADDRESS'),
                            createdOn: t('secondary:COMMON_CREATED_ON'),
                            royaltyFee: t('secondary:COMMON_ROYALTY_FEE'),
                            share: t('secondary:COMMON_SHARE'),
                            volume: t('secondary:COMMON_VOLUME'),
                            floor: t('secondary:COMMON_FLOOR_PRICE'),
                            bestOffer: t('secondary:COLLECTION_BEST_OFFER'),
                            totalSupply: t('secondary:COMMON_TOTAL_SUPPLY'),
                            listing: t('secondary:COMMON_LISTING'),
                            ownerUnique: t('secondary:OWNER_UNIQUE')
                        }}
                    />

                    {/* Here is how to use NFTShowcase component */}
                    {/* We use 96px because padding of desktop for this page is 48px each side for
                    desktop and 16px for tablet and mobile respectively. */}
                    {/* <div className='desktop:w-[calc(100%+96px)] h-fit w-[calc(100%+32px)]'>
                        <NFTShowcase images={mockNFTShowcaseImages} />
                    </div> */}

                    <div className='flex w-full items-center justify-start pb-6'>
                        <ButtonGroup
                            activeTab={activeTab?.key}
                            onChange={(e) => {
                                handleChangeTab(e)
                            }}
                            tabs={TABS_LIST}
                            type='TAB'
                        />
                    </div>
                    {activeTab?.key === 'items' && <ItemsTab currencyListData={currencyListData} metaData={metaData} />}
                    {activeTab?.key === 'activity' && <ActivityTab metaData={metaData} />}
                    {activeTab?.key === 'overview' && hasOverview && (
                        <OverviewTab
                            collectionName={metaData?.name}
                            hasOverview={hasOverview}
                            isVerify={metaData?.is_official}
                            nftDropDescriptionItem={nftDropDescriptionData?.items?.[0]}
                            nftDropEventData={nftDropEventData}
                        />
                    )}
                </div>
            </Layout>
            {origin && isShare && (
                <ShareModal
                    onClose={() => {
                        setShare(false)
                    }}
                    onCopy={() => {
                        addToast({
                            context: `${t('secondary:COMMON_COPIED')} ${origin + router?.asPath}`,
                            type: 'success'
                        })
                        setShare(false)
                    }}
                    text={origin ? origin + router?.asPath : ''}
                    title='Share'
                    visible={isShare}
                    wordings={{
                        buttonText: t('secondary:COMMON_COPY')
                    }}
                ></ShareModal>
            )}
        </>
    )
}

export default CollectionDetailPage
export const getServerSideProps = async ({ query }: GetServerSidePropsContext) => {
    const contractAddress = query.id as string

    // Collection and currencies are required: a backend failure throws and renders the 500 page.
    // The NFT-drop data is optional; most collections have no drop.
    const [collectionList, currencyList, nftDropDescriptionData, dropEventList] = await Promise.all([
        api.get<CollectionApiAPIGetCollectionListResponse>('/collection/list', {
            auth: false,
            query: { contract_addresses: contractAddress, limit: 1 }
        }),
        api.get<CurrencyApiAPIGetCurrencyListResponse>('/currency/list', { auth: false }),
        orFallback(
            api.get<NftDropApiAPIGetDropDescriptionResponse>(`/nft-drop/description/${contractAddress}`, { auth: false }),
            null
        ),
        orFallback(
            api.get<NftDropApiAPIGetNFTDropResponse>('/nft-drop/event/list', {
                auth: false,
                query: { contract_address: contractAddress }
            }),
            null
        )
    ])

    const metaData: CollectionServiceCollection = collectionList?.collections?.[0] ?? null
    if (!metaData) {
        return { notFound: true }
    }

    // currency_image is optional; appending the cache-buster to a missing image produced
    // "undefined?v=1", which next/image rejects by throwing.
    const currencyListData: CurrencyApiResponseCurrency[] = (currencyList?.currencies ?? []).map((currency) =>
        currency?.currency_image ? { ...currency, currency_image: `${currency.currency_image}?v=1` } : currency
    )

    return {
        props: {
            metaData,
            currencyListData,
            nftDropDescriptionData: nftDropDescriptionData ?? null,
            nftDropEventData: dropEventList?.drop_event?.[0] ?? null
        }
    }
}

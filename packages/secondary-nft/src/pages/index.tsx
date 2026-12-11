import { GetServerSideProps } from 'next'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useMemo, useState } from 'react'

import { Banner } from '@marketplace/secondary-nft-uikit/src/components/organisms/Banner/Banner'
import type { ITrendingTableProps } from '@marketplace/secondary-nft-uikit/src/components/organisms/TrendingTable/TrendingTable'

import {
    BannerServiceGetBannersResponse,
    CollectionApiAPIGetCollectionListResponse,
    CollectionServiceCollection
} from '@services/secondary/data-contracts'
import { type ICollectionsSection } from '@components/homepage/CollectionsSection'
import { ICollectionTrendingPayload, useCollectionList, useCollectionTrending } from '@hooks/swr-api/collectionApi'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'
import { api, orFallback } from '@lib/api'

const AnnoucementModal = dynamic(() => import('@components/Modal/Annoucement'), { ssr: false })
const Layout = dynamic(() => import('@components/Layout'))
const SectionHead = dynamic(() => import('@components/section/SectionHead'))
const TrendingTable = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/TrendingTable/TrendingTable'),
    {
        ssr: false
    }
)
const CollectionsSection = dynamic(() => import('@components/homepage/CollectionsSection'), { ssr: false })

interface IHomePageProps {
    resolvedUrl: string
    locale: string
    collectionNewestList: CollectionApiAPIGetCollectionListResponse
    bannerData: BannerServiceGetBannersResponse[]
}

const TRENDING_PAGE_SIZE = 10

/** Trending over the last `days` days, ending now when `includeEndDate` is set. */
const buildTrendingQuery = (days: number, includeEndDate?: boolean): ICollectionTrendingPayload => {
    const nowUnixtime = Math.round(Number(new Date()) / 1000)
    return {
        page: 1,
        limit: TRENDING_PAGE_SIZE,
        sort: 'asc',
        start_date: nowUnixtime - (days || 1) * 86400,
        ...(includeEndDate && { end_date: nowUnixtime })
    }
}

const HomePage = ({ locale, bannerData }: IHomePageProps) => {
    const { t } = useTranslation()

    // Built once per filter change, not per render: the window is anchored to "now" and is
    // part of the cache key.
    const [trendingQuery, setTrendingQuery] = useState(() => buildTrendingQuery(1, true))

    const { data: collectionTrendingData, isLoading: collectionTrendingLoading } = useCollectionTrending(trendingQuery, {
        keepPreviousData: true
    })
    const { data: newCollectionListData, isLoading: newCollectionListLoading } = useCollectionList({
        page: 1,
        limit: 10,
        sort: 'desc',
        language: locale?.toUpperCase(),
        order_by: 'created_at'
    })

    const trendingTableItems = useMemo(() => {
        const items = collectionTrendingData?.collections
        return (
            items?.map((item) => ({
                ...item,
                floor_price: {
                    currency: mappingCurrency(item?.floor_price?.currency),
                    price: statNumber(item?.floor_price?.price)
                },
                volume: { currency: mappingCurrency(item?.volume?.currency), price: statNumber(item?.volume?.price) }
            })) || []
        )
    }, [collectionTrendingData?.collections])

    const trendingTableFilter = useMemo(
        () => [
            {
                key: '1',
                name: t('secondary:TRENDING_FILTER_DAY', { day: 1 })
            },
            {
                key: '7',
                name: t('secondary:TRENDING_FILTER_DAYS', { day: 7 })
            },
            {
                key: '14',
                name: t('secondary:TRENDING_FILTER_DAYS', { day: 14 })
            },
            {
                key: '30',
                name: t('secondary:TRENDING_FILTER_DAYS', { day: 30 })
            }
        ],
        []
    )

    const trendingTableHeader = useMemo<ITrendingTableProps['header']>(
        () => [
            {
                key: 'number',
                label: t('secondary:COMMON_NO'),
                className: 'hidden desktop:block',
                labelClassName: 'typo-body2-semi text-colors-text-primary',
                isDesktop: true
            },
            {
                key: 'sharp',
                label: t('secondary:COMMON_SHARP'),
                className: 'block desktop:hidden',
                labelClassName: 'mobile:typo-body2-med tablet:typo-body3-semi text-colors-text-primary',
                isDesktop: false
            },
            {
                key: 'collectionName',
                label: t('secondary:COMMON_COLLECTION'),
                labelClassName: 'mobile:typo-body3-med tablet:typo-body3-semi typo-body2-semi text-colors-text-primary',
                className: ''
            },
            {
                key: 'floorPrice',
                label: t('secondary:COMMON_FLOOR_PRICE'),
                labelClassName: 'mobile:typo-body3-med tablet:typo-body3-semi typo-body2-semi text-colors-text-primary',
                className: ''
            },
            {
                key: 'volumn',
                label: t('secondary:COMMON_VOLUME'),
                labelClassName: 'mobile:typo-body3-med tablet:typo-body3-semi typo-body2-semi text-colors-text-primary',
                className: ''
            }
        ],
        []
    )

    const newCollections = useMemo(
        () =>
            newCollectionListData?.collections?.map((item) => {
                return {
                    key: item?.name,
                    link: item?.address,
                    floorPrice: statNumber(item?.floor_price?.price),
                    floorPriceCurrency: mappingCurrency(item?.floor_price?.currency),
                    imageSrc: item?.image,
                    supply: statNumber(item?.total_supply),
                    isVerify: item?.is_official
                }
            }),
        [newCollectionListData]
    )

    return (
        <>
            {/* Note : seo tag */}
            <SectionHead />
            <Layout className={'mobile:pl-4 tablet:pl-6'} isShowFooter>
                <>
                    <div className='!h-auto'>
                        <div className='tablet:-mt-[104px] mobile:-mt-[104px] xxlDesktop:-mx-[1008px] -mx-[calc((100vw-100%)/2)] -mt-[120px]'>
                            <Banner items={bannerData} />
                        </div>
                    </div>

                    <div className='desktop:h-[801px] tablet:h-[505px] mobile:h-[409px]'>
                        <div className='mt-[56px]'>
                            <TrendingTable
                                data={trendingTableItems as unknown as CollectionServiceCollection[]}
                                filter={trendingTableFilter}
                                header={trendingTableHeader}
                                key={`homepage-trending-table`}
                                loading={collectionTrendingLoading || collectionTrendingData?.collections?.length === 0}
                                onChangeFilter={(e) => {
                                    setTrendingQuery(buildTrendingQuery(Number(e)))
                                }}
                                wordings={{
                                    buttonLabel: t('secondary:COMMON_VIEW_ALL'),
                                    title: t('secondary:COMMON_TRENDING'),
                                    noData: t('secondary:COMMON_NO_COLLECTION_YET')
                                }}
                            />
                        </div>
                    </div>

                    <CollectionsSection
                        data={newCollections as unknown as ICollectionsSection['data']}
                        key={`homepage-collection-section`}
                        loading={newCollectionListLoading}
                        wordings={{
                            title: t('secondary:COMMON_NEW_COLLECTIONS'),
                            buttonLabel: t('secondary:COMMON_VIEW_ALL'),
                            supply: t('secondary:COMMON_SUPPLY'),
                            floorPrice: t('secondary:COMMON_FLOOR_PRICE')
                        }}
                    />

                    <AnnoucementModal locale={locale?.toUpperCase()} />
                </>
            </Layout>
        </>
    )
}

interface IBannerList {
    items?: BannerServiceGetBannersResponse[]
}

/** The banner is decoration: an unreachable banner API must not take the home page down. */
const getBanner = (locale: string) =>
    orFallback(
        api
            .get<IBannerList>('/banner', { auth: false, headers: { language: locale?.toUpperCase() || '' } })
            .then((data) => data?.items ?? []),
        [] as BannerServiceGetBannersResponse[]
    )

export const getServerSideProps: GetServerSideProps = async (props) => {
    const { locale, resolvedUrl } = props
    const newURL = resolvedUrl.split('?', 1)[0].slice(1)

    const bannerData = await getBanner(locale)
    return {
        props: {
            locale,
            newURL,
            bannerData
        }
    }
}

export default HomePage

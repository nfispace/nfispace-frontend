import { GetServerSideProps, NextPage } from 'next'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useSearchParams } from 'next/navigation'
import router from 'next/router'
import { useEffect, useState } from 'react'

import { CollectionApiAPIGetCollectionListResponse, CollectionServiceCollection } from '@services/secondary/data-contracts'
import { ICollectionPayload, useCollectionList } from '@hooks/swr-api/collectionApi'
import { DEFAULT_OG_IMAGE_WIDE } from '@constants/api'
import { api } from '@lib/api'
import { CHAIN_NAME } from '@constants/chain'

const Layout = dynamic(() => import('@components/Layout'))
const SectionHead = dynamic(() => import('@components/section/SectionHead'))
const Dropdown = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Dropdown/Dropdown'))
const Pagination = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Pagination/Pagination'))
const ExplorerCollectionCard = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/organisms/ExplorerCollectionCard/ExplorerCollectionCard')
)
const ExplorerCollectionSkeletonCard = dynamic(
    import(
        '@marketplace/secondary-nft-uikit/src/components/organisms/ExplorerCollectionSkeletonCard/ExplorerCollectionSkeletonCard'
    )
)

interface IExploreCollectionPageProps {
    locale: string
    collectionList: CollectionApiAPIGetCollectionListResponse
}

const PAGE_SIZE = 20

const ExploreCollectionPage: NextPage<IExploreCollectionPageProps> = ({ collectionList }) => {
    const usp = useSearchParams()

    const orderBy = usp.get('order_by') || 'created_at'
    const sort = (usp.get('sort') || 'desc') as 'asc' | 'desc'
    const page = Number(usp.get('page')) || 1

    const { t } = useTranslation()
    const [collectionData, setCollectionData] = useState<CollectionServiceCollection[]>([])
    const [filter, setFilter] = useState<ICollectionPayload>({
        limit: PAGE_SIZE,
        page: page,
        order_by: orderBy,
        sort
    })

    const { data, isLoading } = useCollectionList(filter, { fallbackData: collectionList, revalidateOnMount: false })

    const filterDropdown = [
        { key: 'desc', name: t('secondary:FILTER_NEWEST') },
        { key: 'asc', name: t('secondary:FILTER_OLDEST') },
        { key: 'volume', name: t('secondary:FILTER_VOLUME') }
    ]

    const getCollectionPayload = (pageProp?: number, sortProp?: 'asc' | 'desc' | 'volume') => {
        let collectionPayload = {
            page: pageProp ? pageProp : filter.page,
            limit: PAGE_SIZE
        } as ICollectionPayload

        if (sortProp === 'volume') {
            collectionPayload = {
                ...collectionPayload,
                order_by: sortProp,
                sort: 'desc'
            }
        } else if (sortProp === 'asc' || sortProp === 'desc') {
            collectionPayload = {
                ...collectionPayload,
                sort: sortProp,
                order_by: 'created_at'
            }
        }

        return collectionPayload
    }

    const redirectByFilter = (query: any, pathname: string) => {
        router.replace(
            {
                pathname: pathname,
                query
            },
            undefined,
            { shallow: true }
        )
    }

    const handleChangePage = (page: number) => {
        const collectionPayload = getCollectionPayload(page, orderBy === 'volume' ? orderBy : sort === 'asc' ? 'asc' : 'desc')
        setFilter((p) => {
            return { ...p, ...collectionPayload }
        })
        redirectByFilter(collectionPayload, `/explore/`)
    }

    const handleChangeFilter = (option: { key: 'asc' | 'desc' | 'volume'; name: string }) => {
        const collectionPayload = getCollectionPayload(filter.page, option.key)
        setFilter({ ...collectionPayload, page: 1 })
        redirectByFilter(collectionPayload, `/explore/`)
    }

    useEffect(() => {
        const collectionPayload = getCollectionPayload(
            null,
            ((orderBy === 'volume' ? 'volume' : sort) as 'asc' | 'desc' | 'volume') || 'desc'
        )
        setFilter(collectionPayload)
    }, [])

    useEffect(() => {
        if (data) {
            setCollectionData(data?.collections)
        }
    }, [data])

    const gridClasses = `grid mediumMobile:grid-cols-1 mobile:grid-cols-2 miniTablet:grid-cols-2 tablet:grid-cols-3 desktop:grid-cols-4 fhdDesktop:grid-cols-5`

    //Note : set meta tag
    const metaTag = {
        title: 'Explore Top NFT Collections! | NFISpace',
        description: `The most unique and trending NFT collections. Explore, buy, offer, and transfer the best price NFTs to your collection today on ${CHAIN_NAME}!`,
        image: DEFAULT_OG_IMAGE_WIDE
    }

    return (
        <>
            <SectionHead description={metaTag?.description} og={{ image: metaTag?.image }} title={metaTag?.title} />
            <Layout>
                <div className='flex h-full  w-full flex-col gap-10'>
                    <div className='gap-spacing-md flex h-max w-full flex-row justify-between'>
                        <h1 className='mobile:typo-body3-med typo-h3-semi text-colors-text-primary flex w-full min-w-[164px] items-center'>
                            {t('secondary:COMMON_EXPLORE_COLLECTIONS')}
                        </h1>
                        <div className='h-12 w-full max-w-[324px]'>
                            <Dropdown
                                arrowSize={14}
                                arrowType='chevron'
                                defaultValue={
                                    filter.order_by === 'volume'
                                        ? t('secondary:FILTER_VOLUME')
                                        : filter.sort === 'desc'
                                          ? t('secondary:FILTER_NEWEST')
                                          : filter.sort === 'asc'
                                            ? t('secondary:FILTER_OLDEST')
                                            : null
                                }
                                iconColor='var(--colors-foreground-tertiary)'
                                onChange={handleChangeFilter}
                                optionTextClassName='typo-body3-reg'
                                options={filterDropdown}
                                valueTextClassName='typo-body2-reg'
                                widthFull={true}
                            />
                        </div>
                    </div>
                    <div className='flex h-full w-full flex-col items-center justify-center gap-6'>
                        <div className={`h-full w-full items-start gap-4 ${gridClasses}`}>
                            {/* if have fallback but state didn't set show fallback data */}
                            {/* after data already set state show real data */}
                            {/* skeleton for loading state */}
                            {collectionList && collectionData?.length === 0
                                ? collectionList?.collections?.map((value, i) => {
                                      return (
                                          <ExplorerCollectionCard
                                              background={value.image}
                                              cover={value.image}
                                              floorPrice={value.floor_price?.price}
                                              key={'collection card' + i}
                                              link={'/collection/' + value.address}
                                              name={value.name}
                                              volume={value.volume?.price}
                                              wordings={{
                                                  volume: 'Volume',
                                                  floorPrice: 'Floor Price',
                                                  volumeCurrency: value?.volume?.currency,
                                                  floorPriceCurrency: value?.floor_price?.currency
                                              }}
                                          />
                                      )
                                  })
                                : collectionData && collectionData?.length !== 0 && !isLoading
                                  ? collectionData?.map((value, i) => {
                                        return (
                                            <ExplorerCollectionCard
                                                background={value.image}
                                                cover={value.image}
                                                floorPrice={value.floor_price?.price}
                                                key={'collection card' + i}
                                                link={'/collection/' + value.address}
                                                name={value.name}
                                                volume={value.volume?.price}
                                                wordings={{
                                                    volume: 'Volume',
                                                    floorPrice: 'Floor Price',
                                                    volumeCurrency: value?.volume?.currency,
                                                    floorPriceCurrency: value?.floor_price?.currency
                                                }}
                                            />
                                        )
                                    })
                                  : Array?.from(Array(PAGE_SIZE))?.map((_, i) => {
                                        return <ExplorerCollectionSkeletonCard key={'collection card skeleton' + i} />
                                    })}
                        </div>
                        {!isLoading && (
                            <Pagination
                                onPageChange={handleChangePage}
                                page={filter.page}
                                pageSize={PAGE_SIZE}
                                totalItems={data?.pagination?.total}
                            />
                        )}
                    </div>
                </div>
            </Layout>
        </>
    )
}

export const getServerSideProps: GetServerSideProps = async ({ locale, query: { order_by, sort, page } }) => {
    // A backend failure throws and renders the 500 page; it is not a missing page.
    const collectionList = await api.get<CollectionApiAPIGetCollectionListResponse>('/collection/list', {
        auth: false,
        query: {
            page: Number(page) || 1,
            limit: PAGE_SIZE,
            order_by: order_by as string,
            sort: sort as string
        }
    })

    return { props: { collectionList, locale } }
}

export default ExploreCollectionPage

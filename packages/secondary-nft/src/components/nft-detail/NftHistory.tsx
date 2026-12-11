import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import startCase from 'lodash/startCase'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useMemo } from 'react'
import { useSelector } from 'react-redux'

import { Avatar } from '@marketplace/secondary-nft-uikit/src/components/atoms/Avatar/Avatar'

import { isBurnAddress } from '@helpers/is-burn-address'
import { IResGetNftHistory, IResGetNftHistoryItem } from '@hooks/swr-api/nftApi'
import useEstimateMultiCurrency from '@hooks/useEstimateMultiCurrency'
import { appSelectorNftProfiles } from '@redux/slice/nft-profile/nftProfileSlice'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'
import { hideText } from '@utils/text'
import { env } from '@lib/env'
const ExternalLinkIcon = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ExternalLinkIcon/ExternalLinkIcon')
)
const ContainerCollapse = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/molecules/ContainerCollapse/ContainerCollapse')
)
const MainTable = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainTable/MainTable'))
const HistoryIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/HistoryIcon/HistoryIcon'))

interface INftHistory {
    nftHistoryData: IResGetNftHistory
    loading: boolean
    onChangePage: (page: number) => void
    ownerAddress?: string
}
interface IHistoryItem {
    activity: JSX.Element
    price: JSX.Element
    usd: JSX.Element
    from: JSX.Element
    to: JSX.Element
    time: JSX.Element
}
const NftHistory = (props: INftHistory) => {
    const { nftHistoryData, onChangePage, loading = true, ownerAddress } = props
    dayjs.extend(relativeTime)
    const { t } = useTranslation()
    const { profiles } = useSelector(appSelectorNftProfiles)
    const { convertCurrencyToUSD } = useEstimateMultiCurrency()

    const wordings: {
        activity: string
        price: string
        usd: string
        from: string
        to: string
        time: string
        expired: string
    } = {
        activity: t('secondary:COMMON_ACTIVITY'),
        price: t('secondary:COMMON_PRICE'),
        usd: t('secondary:COMMON_USD'),
        from: t('secondary:COMMON_FROM'),
        to: t('secondary:COMMON_TO'),
        time: t('secondary:COMMON_TIME'),
        expired: t('secondary:COMMON_EXPIRED')
    }

    const tableRecords: IHistoryItem[] = useMemo(() => {
        const records = nftHistoryData?.activities
        const recordComponent = (item: IResGetNftHistoryItem) => {
            const isOwnerFrom = ownerAddress ? ownerAddress?.toLowerCase() === item?.from?.toLowerCase() : false
            const isOwnerTo = ownerAddress ? ownerAddress?.toLowerCase() === item?.to?.toLowerCase() : false
            const convertedUSD = convertCurrencyToUSD(item?.price, item?.currency)

            return {
                activity: (
                    <div className='flex flex-col'>
                        <span className='typo-body3-reg text-colors-text-primary'>
                            {isBurnAddress(item?.from) || item?.event_name?.toLowerCase() === 'mint'
                                ? t('secondary:COMMON_MINT')
                                : startCase(item?.event_name)}
                        </span>
                        {item?.is_expired && <span className='typo-body3-reg text-colors-text-error'>{wordings.expired}</span>}
                    </div>
                ),
                price: (
                    <div className='typo-body3-reg text-colors-text-primary'>
                        {item?.price ? `${statNumber(item?.price)} ${mappingCurrency(item?.currency)}` : '-'}
                    </div>
                ),
                usd: (
                    <div className='typo-body3-reg text-colors-text-primary'>
                        {`${
                            item?.price && item?.currency
                                ? convertedUSD
                                    ? convertedUSD + ` ${mappingCurrency(`usd`)}`
                                    : '-'
                                : '-'
                        }`}
                    </div>
                ),
                from: isBurnAddress(item?.from) ? (
                    <span className='typo-body3-reg text-colors-text-primary'>{t('secondary:COMMON_NULL_ADDRESS')}</span>
                ) : (
                    <Link
                        className={`flex items-center gap-1 ${isBurnAddress(item?.from) && 'pointer-events-none'}`}
                        href={`/profile/${item?.from}`}
                        target='_blank'
                    >
                        <div className='flex gap-1'>
                            <Avatar
                                circle={true}
                                quality={80}
                                size={24}
                                src={
                                    profiles?.[item?.from]?.thumbnail_image ? profiles?.[item?.from]?.thumbnail_image : item?.from
                                }
                                type={profiles?.[item?.from]?.thumbnail_image ? 'IMAGE' : 'IDENTICON'}
                            />
                            <span className='typo-body3-reg text-colors-text-primary'>
                                {isOwnerFrom ? t('secondary:COMMON_YOU') : item?.from ? hideText(item?.from) : '-'}
                            </span>
                        </div>
                    </Link>
                ),
                to: (
                    <>
                        {item?.to ? (
                            isBurnAddress(item?.to) ? (
                                <span className='typo-body3-reg text-colors-text-primary'>
                                    {t('secondary:COMMON_NULL_ADDRESS')}
                                </span>
                            ) : (
                                <Link
                                    className={`flex items-center gap-1 ${isBurnAddress(item?.to) && 'pointer-events-none'}`}
                                    href={item?.to ? `/profile/${item?.to}` : '#'}
                                    target='_blank'
                                >
                                    <div className='flex gap-1'>
                                        <Avatar
                                            circle={true}
                                            quality={80}
                                            size={24}
                                            src={
                                                profiles?.[item?.to]?.thumbnail_image
                                                    ? profiles?.[item?.to]?.thumbnail_image
                                                    : item?.to
                                            }
                                            type={profiles?.[item?.to]?.thumbnail_image ? 'IMAGE' : 'IDENTICON'}
                                        />
                                        <span className='typo-body3-reg text-colors-text-primary'>
                                            {isOwnerTo ? t('secondary:COMMON_YOU') : item?.to ? hideText(item?.to) : '-'}
                                        </span>
                                    </div>
                                </Link>
                            )
                        ) : (
                            <span className='typo-body3-reg text-colors-text-primary'>-</span>
                        )}
                    </>
                ),
                time: (
                    <>
                        {item?.tx_hash && item?.date ? (
                            <Link
                                className='flex items-center gap-1'
                                href={item?.tx_hash ? `${env.EXPLORER_URL}/tx/${item?.tx_hash}` : `#`}
                                target='_blank'
                            >
                                <span className='text-colors-text-brand typo-body3-reg'>
                                    {dayjs(item?.date * 1000)?.fromNow()}
                                </span>
                                {item?.tx_hash && <ExternalLinkIcon color='var(--colors-text-brand)' size={14} />}
                            </Link>
                        ) : (
                            <span className='text-colors-text-primary typo-body3-reg'>
                                {item?.date ? dayjs(item?.date * 1000)?.fromNow() : '-'}
                            </span>
                        )}
                    </>
                )
            } as IHistoryItem
        }

        if (records?.length > 0) {
            return records?.map((item: IResGetNftHistoryItem) => recordComponent(item)) as IHistoryItem[]
        }
        return []
    }, [nftHistoryData?.pagination, convertCurrencyToUSD])

    return (
        <ContainerCollapse
            chevronColor='var(--colors-text-on-brand)'
            chevronSize={16}
            iconTitle={<HistoryIcon color='var(--colors-text-primary)' size={16} />}
            isShow
            wordings={{
                title: t('secondary:COMMON_HISTORY'),
                empty: ''
            }}
        >
            <div className='no-scrollbar max-w-full'>
                <MainTable
                    centerPagination
                    data={tableRecords}
                    hasNextPage={nftHistoryData?.pagination?.hasNextPage}
                    header={[
                        {
                            key: 'activity',
                            label: wordings.activity,
                            className: 'h-[20px]'
                        },
                        {
                            key: 'price',
                            label: wordings.price,
                            className: 'h-[20px] pl-spacing-4xl'
                        },
                        {
                            key: 'usd',
                            label: wordings.usd,
                            className: 'h-[20px] pl-spacing-4xl'
                        },
                        {
                            key: 'from',
                            label: wordings.from,
                            className: 'h-[20px] pl-spacing-4xl'
                        },
                        {
                            key: 'to',
                            label: wordings.to,
                            className: 'h-[20px] pl-spacing-4xl'
                        },
                        {
                            key: 'time',
                            label: wordings.time,
                            className: 'h-[20px] pl-spacing-4xl'
                        }
                    ]}
                    hideEdgeButtons
                    itemPerPage={5}
                    loading={loading}
                    numberRow={nftHistoryData?.activities?.length || 1}
                    onPaginate={onChangePage}
                    skeletonRowClassName='h-10'
                    tableClassName='!bg-colors-component-buttons-secondary-foreground-hover'
                    tableName='history-nft-table'
                    tdClassName='pt-spacing-xl'
                    tdItemClass='h-[40px]  pl-spacing-4xl'
                    wordings={{
                        noData: t('secondary:COMMON_NO_EVENT_HAVE_OCCURED_YET')
                    }}
                />
            </div>
        </ContainerCollapse>
    )
}

export default NftHistory

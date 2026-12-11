import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import Link from 'next/link'

import { IHeaders } from '@marketplace/secondary-nft-uikit/src/components/organisms/MainTable/MainTable'

import { ActivityServiceActivity } from '@services/secondary/data-contracts'
import { isBurnAddress } from '@helpers/is-burn-address'
import { PROFILE_ACTIVITY_PAGE_SIZE } from '@hooks/profile/useProfileActivity'
import useEstimateMultiCurrency from '@hooks/useEstimateMultiCurrency'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'
import { hideText } from '@utils/text'
import { env } from '@lib/env'

import ActivityEventLabel, { TActivityEvent } from './ActivityEventLabel'

dayjs.extend(relativeTime)

const MainTable = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainTable/MainTable'))
const AvatarWithLabel = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/molecules/AvatarWithLabel/AvatarWithLabel')
)
const ExternalLinkIcon = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ExternalLinkIcon/ExternalLinkIcon')
)

const SKELETON_ROW = 10
const HEADER_CLASS = 'pl-0 pb-4 border-b border-colors-text-primary border-opacity-10'

/** API event name to the label shown; activity names not listed here are not rendered. */
const EVENT_BY_NAME: Record<string, TActivityEvent> = {
    list: 'list',
    offers: 'offer',
    transfer: 'transfer',
    mint: 'mint',
    sold: 'sold',
    cancel: 'cancel'
}

interface IActivityTableProps {
    activities: ActivityServiceActivity[]
    loading: boolean
    currentPage: number
    hasNextPage: boolean
    onPaginate: (page: number) => void
    /** Shown as "You" in the from/to columns */
    ownerAddress?: string
}

const ActivityTable = ({ activities, loading, currentPage, hasNextPage, onPaginate, ownerAddress }: IActivityTableProps) => {
    const { t } = useTranslation()
    const { convertCurrencyToUSD } = useEstimateMultiCurrency()

    const headers: IHeaders[] = [
        { label: t('secondary:COMMON_EVENT'), key: 'event', className: HEADER_CLASS },
        { label: t('secondary:COMMON_ITEM'), key: 'item', className: HEADER_CLASS },
        { label: t('secondary:COMMON_PRICE'), key: 'price', className: HEADER_CLASS },
        { label: t('secondary:COMMON_QUANTITY'), key: 'quantity', className: HEADER_CLASS },
        { label: t('secondary:COMMON_FROM'), key: 'from', className: HEADER_CLASS },
        { label: t('secondary:COMMON_TO'), key: 'to', className: HEADER_CLASS },
        { label: t('secondary:COMMON_TIME'), key: 'time', className: HEADER_CLASS }
    ]

    const addressLabel = (address: string) => {
        if (ownerAddress && ownerAddress.toLowerCase() === address?.toLowerCase()) return t('secondary:COMMON_YOU')
        if (!address) return '-'
        return isBurnAddress(address) ? t('secondary:COMMON_NULL_ADDRESS') : hideText(address)
    }

    const buildRow = (item: ActivityServiceActivity, index: number) => {
        // Transfers from the burn address are mints.
        const eventName = isBurnAddress(item?.from) || item?.event_name?.toLowerCase() === 'mint' ? 'mint' : item?.event_name
        const event = EVENT_BY_NAME[eventName]
        if (!event) return null

        const convertedUSD = convertCurrencyToUSD(item?.price, item?.currency)
        const timeAgo = dayjs(item?.date * 1000).fromNow()

        return {
            event: <ActivityEventLabel event={event} isExpired={item?.is_expired} />,
            item: (
                <AvatarWithLabel
                    circle={false}
                    key={`${item?.nft_id}_${index}`}
                    label={item?.nft_name}
                    labelClass='typo-body3-semi text-colors-text-primary truncate'
                    link={'/nft/' + item?.nft_id}
                    radius='rounded-radius-xl'
                    size={48}
                    src={item?.nft_image}
                    type='IMAGE'
                />
            ),
            price: (
                <div className='inline-block'>
                    {eventName === 'transfer' ? (
                        <p className='typo-body3-semi text-colors-text-primary'>-</p>
                    ) : (
                        <>
                            <p className='typo-body3-semi text-colors-text-primary'>
                                {statNumber(item?.price)} <span className='typo-body3-semi'>{item?.currency}</span>
                            </p>
                            <p className='typo-small-reg text-colors-text-tertiary'>
                                {convertedUSD
                                    ? `${convertedUSD?.includes('<') ? convertedUSD : `≈ ${convertedUSD}`} ${mappingCurrency(
                                          `usd`
                                      )}`
                                    : ''}
                            </p>
                        </>
                    )}
                </div>
            ),
            quantity: (
                <div className='typo-body3-semi text-colors-text-primary flex w-full items-center justify-center'>
                    {item?.quantity}
                </div>
            ),
            from: <p className='text-colors-text-primary typo-body3-med'>{addressLabel(item?.from)}</p>,
            to: <p className='text-colors-text-primary typo-body3-med'>{addressLabel(item?.to)}</p>,
            time: item?.tx_hash ? (
                <Link
                    className='cursor-pointer'
                    href={`${env.EXPLORER_URL}/tx/${item?.tx_hash}`}
                    target='_blank'
                >
                    <span className='typo-body3-med text-colors-text-brand flex items-center justify-start gap-1'>
                        {timeAgo}
                        <ExternalLinkIcon size={16} />
                    </span>
                </Link>
            ) : (
                <span className='typo-body3-med text-colors-text-primary flex items-center justify-start gap-1'>{timeAgo}</span>
            )
        }
    }

    return (
        <MainTable
            borderHeaders={false}
            centerPagination
            containerClassName='w-full'
            currentPage={currentPage}
            data={activities?.map(buildRow)}
            hasNextPage={hasNextPage}
            header={headers}
            headerClassName='pr-spacing-5xl'
            hideEdgeButtons
            isShowSpecial
            itemPerPage={PROFILE_ACTIVITY_PAGE_SIZE}
            loading={loading}
            numberRow={SKELETON_ROW}
            onPaginate={onPaginate}
            skeletonClassName={'flex flex-row gap-6 p-4 h-12'}
            skeletonRowClassName={'flex gap-spacing-3xl pt-spacing-4xl'}
            tableName='my-activity-table'
            tbodyClassName='before:content-[` `] before:min-h-[16px] before:block'
            tdClassName='pb-spacing-xl pr-spacing-5xl'
            tdItemClass='h-12'
            wordings={{ noData: t('secondary:COMMON_NO_EVENT_HAVE_OCCURED_YET') }}
        />
    )
}

export default ActivityTable

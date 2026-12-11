import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import { type Translate } from 'next-translate'
import dynamic from 'next/dynamic'
import Link from 'next/link'

import { Skeleton } from '@marketplace/secondary-nft-uikit/src/components/atoms/Skeleton'

import { type ActivityServiceActivity } from '@services/secondary/data-contracts'
import { isBurnAddress } from '@helpers/is-burn-address'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'
import { hideText } from '@utils/text'
import { env } from '@lib/env'

import ActivityEventLabel, { isKnownActivityEvent } from './ActivityEventLabel'

dayjs.extend(relativeTime)

const AvatarWithLabel = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/molecules/AvatarWithLabel/AvatarWithLabel'),
    {
        loading: () => <Skeleton active className='min-w-[200px] rounded-full' height={16} type='square' />
    }
)
const ExternalLinkIcon = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ExternalLinkIcon/ExternalLinkIcon')
)

const HEADER_CELL_CLASS = 'h-[20px] pb-4 pl-0 '

export const activityTableHeader = (t: Translate) => [
    { label: t('secondary:FILTER_EVENT'), key: 'event', className: HEADER_CELL_CLASS },
    { label: t('secondary:FILTER_ITEM'), key: 'item', className: HEADER_CELL_CLASS },
    { label: t('secondary:FILTER_PRICE'), key: 'price', className: HEADER_CELL_CLASS },
    {
        label: t('secondary:FILTER_QUANTITY'),
        key: 'quantity',
        className: 'h-[20px] flex justify-center items-baseline pb-4 pl-0'
    },
    { label: t('secondary:FILTER_FROM'), key: 'from', className: 'h-[20px] pb-4 pl-0' },
    { label: t('secondary:FILTER_TO'), key: 'to', className: HEADER_CELL_CLASS },
    { label: t('secondary:FILTER_TIME'), key: 'time', className: HEADER_CELL_CLASS }
]

const formatAddress = (address: string, t: Translate) => {
    if (!address) return '-'
    return isBurnAddress(address) ? t('secondary:COMMON_NULL_ADDRESS') : hideText(address)
}

const formatUsdEstimate = (convertedUSD: string) => {
    if (!convertedUSD) return ''
    return `${convertedUSD.includes('<') ? convertedUSD : `≈ ${convertedUSD}`} ${mappingCurrency('usd')}`
}

/** Builds one MainTable row, or null for events the table does not show. */
export const buildActivityRow = (
    item: ActivityServiceActivity,
    t: Translate,
    convertCurrencyToUSD: (amount: number, symbol: string) => string
) => {
    // A transfer out of the burn address is a mint
    const eventName = isBurnAddress(item?.from) ? 'mint' : item?.event_name
    if (!isKnownActivityEvent(eventName)) return null

    const timeAgo = dayjs(item?.date * 1000).fromNow()

    return {
        event: <ActivityEventLabel eventName={eventName} isExpired={item?.is_expired} />,
        item: (
            <AvatarWithLabel
                circle={false}
                label={`${item?.nft_name}`}
                labelClass='typo-body3-med'
                link={`/nft/` + item?.nft_id}
                radius='rounded-xl'
                size={48}
                src={item?.nft_image}
                type='IMAGE'
            />
        ),
        price: (
            <div className='inline-block'>
                <p className=' typo-body3-med'>
                    {item?.price ? statNumber(item?.price) + ` ${mappingCurrency(item?.currency)}` : '-'}
                </p>
                <p className=' typo-small-reg text-colors-text-tertiary'>
                    {formatUsdEstimate(convertCurrencyToUSD(item?.price, item?.currency))}
                </p>
            </div>
        ),
        quantity: <div className='typo-body3-med w-full text-center'>{item?.quantity}</div>,
        from: <p className='typo-body3-med'>{formatAddress(item?.from, t)}</p>,
        to: <p className='typo-body3-med'>{formatAddress(item?.to, t)}</p>,
        time: item?.tx_hash ? (
            <Link className='cursor-pointer' href={`${env.EXPLORER_URL}/tx/${item?.tx_hash}`} target='_blank'>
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

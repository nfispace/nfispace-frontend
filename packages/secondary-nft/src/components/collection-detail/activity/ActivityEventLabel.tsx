import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { type ComponentType } from 'react'

import { MintIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/MintIcon/MintIcon'
import { Skeleton } from '@marketplace/secondary-nft-uikit/src/components/atoms/Skeleton'

const IconWithLabel = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/molecules/IconWithLabel/IconWithLabel'),
    {
        loading: () => <Skeleton active className='min-w-[70px] rounded-full' height={16} type='square' />
    }
)
const OfferIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/OfferIcon/OfferIcon'))
const EventTransfer = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/EventTransfer/EventTransfer')
)
const TagIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/TagIcon/TagIcon'))
const SoldIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/SoldIcon/SoldIcon'))
const CancelIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/CancelIcon/CancelIcon'))

type TIcon = ComponentType<{ color?: string; size?: number }>

interface IEventConfig {
    Icon: TIcon
    iconSize: number
    labelKey: string
    /** List and offer events can expire; the others cannot. */
    canExpire?: boolean
}

/** Keyed by the activity API's event_name. */
const EVENT_CONFIG: Record<string, IEventConfig> = {
    list: { Icon: TagIcon, iconSize: 16, labelKey: 'secondary:COMMON_LIST', canExpire: true },
    offers: { Icon: OfferIcon, iconSize: 18, labelKey: 'secondary:COMMON_OFFER', canExpire: true },
    transfer: { Icon: EventTransfer, iconSize: 20, labelKey: 'secondary:COMMON_TRANSFER' },
    mint: { Icon: MintIcon, iconSize: 20, labelKey: 'secondary:COMMON_MINT' },
    sold: { Icon: SoldIcon, iconSize: 16, labelKey: 'secondary:COMMON_SOLD' },
    cancel: { Icon: CancelIcon, iconSize: 16, labelKey: 'secondary:COMMON_CANCEL' }
}

export const isKnownActivityEvent = (eventName: string) => eventName in EVENT_CONFIG

const ActivityEventLabel = ({ eventName, isExpired }: { eventName: string; isExpired?: boolean }) => {
    const { t } = useTranslation()
    const config = EVENT_CONFIG[eventName]
    if (!config) return null

    const { Icon, iconSize, labelKey, canExpire } = config
    const title = <p className='typo-body3-semi text-colors-text-primary'>{t(labelKey)}</p>

    return (
        <IconWithLabel
            className='flex w-full items-center justify-start gap-2'
            icon={<Icon color='var(--colors-text-primary)' size={iconSize} />}
            label={
                canExpire ? (
                    <div className='flex w-full flex-col'>
                        {title}
                        {isExpired ? (
                            <p className='typo-small-med text-colors-text-error'>{t('secondary:COMMON_EXPIRED')}</p>
                        ) : null}
                    </div>
                ) : (
                    title
                )
            }
        />
    )
}

export default ActivityEventLabel

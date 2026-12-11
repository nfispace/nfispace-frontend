import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

const IconWithLabel = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/molecules/IconWithLabel/IconWithLabel')
)
const OfferIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/OfferIcon/OfferIcon'))
const EventTransfer = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/EventTransfer/EventTransfer')
)
const TagIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/TagIcon/TagIcon'))
const SoldIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/SoldIcon/SoldIcon'))
const CancelIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/CancelIcon/CancelIcon'))
const MintIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/MintIcon/MintIcon'))

export type TActivityEvent = 'offer' | 'transfer' | 'mint' | 'list' | 'sold' | 'cancel'

const ICON_COLOR = 'var(--colors-text-primary)'

const EVENTS: Record<TActivityEvent, { icon: JSX.Element; labelKey: string; showExpired: boolean }> = {
    offer: { icon: <OfferIcon color={ICON_COLOR} size={18} />, labelKey: 'secondary:COMMON_OFFER', showExpired: true },
    transfer: {
        icon: <EventTransfer color={ICON_COLOR} size={20} />,
        labelKey: 'secondary:COMMON_TRANSFER',
        showExpired: false
    },
    mint: { icon: <MintIcon color={ICON_COLOR} size={20} />, labelKey: 'secondary:COMMON_MINT', showExpired: false },
    list: { icon: <TagIcon color={ICON_COLOR} size={16} />, labelKey: 'secondary:COMMON_LIST', showExpired: true },
    sold: { icon: <SoldIcon color={ICON_COLOR} size={16} />, labelKey: 'secondary:COMMON_SOLD', showExpired: false },
    cancel: { icon: <CancelIcon color={ICON_COLOR} size={16} />, labelKey: 'secondary:COMMON_CANCEL', showExpired: false }
}

interface IActivityEventLabelProps {
    event: TActivityEvent
    isExpired?: boolean
}

/** Icon and name of an activity event; listings and offers also show an "expired" note. */
const ActivityEventLabel = ({ event, isExpired }: IActivityEventLabelProps) => {
    const { t } = useTranslation()
    const { icon, labelKey, showExpired } = EVENTS[event]
    const title = <p className='typo-body3-semi text-colors-text-primary'>{t(labelKey)}</p>

    return (
        <IconWithLabel
            className='flex w-full items-center justify-start gap-2'
            icon={icon}
            label={
                showExpired ? (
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

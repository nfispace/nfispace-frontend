import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { ReactNode } from 'react'

import { ITooltipPosition } from '@marketplace/secondary-nft-uikit/src/components/atoms/Tooltip/Tooltip'

import { OfferServiceCurrency } from '@services/secondary/data-contracts'
import useEstimateMultiCurrency from '@hooks/useEstimateMultiCurrency'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'

const Tooltip = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Tooltip/Tooltip'))
const AvatarWithLabel = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/molecules/AvatarWithLabel/AvatarWithLabel')
)
const ExclamationIcon = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ExclamationIcon/ExclamationIcon'),
    { ssr: false }
)

export const WarningTooltip = ({ children }: { children: ReactNode }) => (
    <div className='z-20 cursor-pointer'>
        <Tooltip
            content={<div className='typo-body3-med text-colors-text-primary text-center'>{children}</div>}
            position={'RIGHT' as ITooltipPosition}
            width='w-[229px]'
        >
            <ExclamationIcon color='var(--colors-foreground-error-secondary)' size={16} />
        </Tooltip>
    </div>
)

interface IOfferItemCellProps {
    nftId: string
    nftName: string
    nftImage: string
    isEnoughBalance: boolean
}

/** NFT thumbnail and name, with a warning when the offerer's balance no longer covers the offer. */
export const OfferItemCell = ({ nftId, nftName, nftImage, isEnoughBalance }: IOfferItemCellProps) => (
    <div className='desktop:gap-[13px] flex items-center gap-2'>
        {isEnoughBalance ? null : (
            <WarningTooltip>Offer will be disabled if the remaining wallet balance is insufficient.</WarningTooltip>
        )}
        <div className='z-10'>
            <AvatarWithLabel
                circle={false}
                label={nftName}
                labelClass='typo-body3-semi'
                link={`/nft/` + nftId}
                radius='rounded-xl'
                size={48}
                src={nftImage}
                type='IMAGE'
            />
        </div>
    </div>
)

interface IOfferPriceCellProps {
    offerPrice: OfferServiceCurrency
    /** Formatted price label; the USD estimate is always derived from the raw price */
    label: ReactNode
}

export const OfferPriceCell = ({ offerPrice, label }: IOfferPriceCellProps) => {
    const { t } = useTranslation()
    const { convertCurrencyToUSD } = useEstimateMultiCurrency()
    const convertedUSD = convertCurrencyToUSD(offerPrice?.price, offerPrice?.symbol)

    return (
        <div className='flex flex-col'>
            <div className='typo-body3-semi text-colors-text-primary'>{label}</div>
            <div className='typo-small-reg text-colors-text-tertiary'>
                {convertedUSD
                    ? `${convertedUSD?.includes('<') ? convertedUSD : `≈  ${convertedUSD}`} ${t('secondary:COMMON_USD')}`
                    : ''}
            </div>
        </div>
    )
}

export const FloorPriceCell = ({ floorPrice }: { floorPrice: OfferServiceCurrency }) => (
    <div className='typo-body3-semi text-colors-text-primary'>
        {floorPrice?.price > 0 ? `${statNumber(floorPrice?.price)} ${mappingCurrency(floorPrice?.symbol)}` : '-'}
    </div>
)

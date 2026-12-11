import dynamic from 'next/dynamic'

import inputPattern from '@utils/inputPattern'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'
import { OfferServiceOffer } from '@services/secondary/data-contracts'

import EstimatePrice from './EstimatePrice'
import { IProfileWordings, ProfileMode } from './types'

const InputNumber = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/InputNumber/InputNumber'))

const LABEL_CLASS = 'typo-body3-med text-colors-text-secondary'
const VALUE_CLASS = 'typo-h3-semi text-colors-text-primary flex gap-2 leading-6'
const BLOCK_CLASS = 'mt-spacing-xl desktop:mt-spacing-3xl'

interface IProfilePriceProps {
    mode: ProfileMode
    nftType?: string
    isOwner: boolean
    isListing?: boolean
    isHasOffer?: boolean
    supply: number
    price: number
    priceCurrency?: string
    ownerListingPrice?: number
    ownerListingPriceCurrency?: string
    offerDetail?: OfferServiceOffer
    estimatePriceCurrency?: string
    maxInputBuy?: number
    onChangeBuyQuantity?: (value: number) => void
    wordings: Pick<IProfileWordings, 'price' | 'bestOffer' | 'tooltip'>
}

/** Price (or best offer) shown on the summary card, plus the ERC-1155 buy quantity stepper. */
const ProfilePrice = ({
    mode,
    nftType,
    isOwner,
    isListing,
    isHasOffer,
    supply,
    price,
    priceCurrency,
    ownerListingPrice,
    ownerListingPriceCurrency,
    offerDetail,
    estimatePriceCurrency,
    maxInputBuy,
    onChangeBuyQuantity,
    wordings
}: IProfilePriceProps) => {
    const { pricePattern } = inputPattern()
    const isOwnerSellView = nftType === 'kap1155' && mode === 'sell'
    const hasOwnerListingPrice = ownerListingPrice !== 0 && ownerListingPrice !== undefined
    const hasPrice = `${price}` !== '0'
    const offerPrice = offerDetail?.offer_price?.price

    const estimate = (amount: number, symbol: string) => (
        <EstimatePrice currencyLabel={estimatePriceCurrency} price={amount} symbol={symbol} tooltip={wordings?.tooltip} />
    )

    const bestOfferValue = (
        <>
            {`${statNumber(Number(offerPrice), 2)} ${mappingCurrency(offerDetail?.symbol)}`}{' '}
            {estimate(offerPrice, offerDetail?.offer_price?.symbol)}
        </>
    )

    const ownerSellLabel = () => {
        if (!isListing && hasPrice) return wordings?.bestOffer
        if (isListing && hasOwnerListingPrice) return wordings?.price
        if (isListing && !hasOwnerListingPrice && offerPrice && isOwner) return wordings?.bestOffer
        return wordings?.price
    }

    const ownerSellPrice = Boolean(ownerListingPrice || offerPrice) && (
        <div className={BLOCK_CLASS}>
            <div className={LABEL_CLASS}>{ownerSellLabel()}</div>
            <div className={VALUE_CLASS}>
                {isListing && hasOwnerListingPrice && (
                    <>
                        {`${statNumber(Number(ownerListingPrice), 2)} ${mappingCurrency(ownerListingPriceCurrency)}`}{' '}
                        {estimate(ownerListingPrice, ownerListingPriceCurrency)}
                    </>
                )}
                {isListing && !hasOwnerListingPrice && isOwner && isHasOffer && bestOfferValue}
                {!isListing && isHasOffer && bestOfferValue}
            </div>
        </div>
    )

    const publicPrice = (
        <div className={BLOCK_CLASS}>
            <div className={LABEL_CLASS}>{!isListing && hasPrice ? wordings?.bestOffer : wordings?.price}</div>
            <div className={VALUE_CLASS}>
                {hasPrice ? (
                    <>
                        {`${statNumber(Number(price), 2)} ${priceCurrency}`} {estimate(price, priceCurrency)}
                    </>
                ) : (
                    '-'
                )}
            </div>
        </div>
    )

    return (
        <div className='desktop:flex-row tablet:justify-between desktop:justify-between mobile:flex-col mobile:gap-spacing-md flex'>
            <div className='mobile:gap-spacing-md mobile:flex mobile:flex-col tablet:gap-spacing-md tablet:flex tablet:flex-col'>
                {isOwnerSellView ? ownerSellPrice : publicPrice}
            </div>

            {nftType === 'kap1155' && isListing && mode === 'buy' && supply > 1 && (
                <div className={BLOCK_CLASS}>
                    <InputNumber
                        defaultValue={1}
                        isUseDebounce={false}
                        maxValue={maxInputBuy}
                        minValue={1}
                        onChangeValue={(value) => onChangeBuyQuantity(value)}
                        regex={pricePattern}
                        widthClass='mobile:w-full'
                    />
                </div>
            )}
        </div>
    )
}

export default ProfilePrice

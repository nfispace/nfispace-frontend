import { faClock, faSquareFull } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useEffect, useState } from 'react'

import ButtonGroup from '@marketplace/secondary-nft-uikit/src/components/molecules/ButtonGroup/ButtonGroup'
import { IOptionButtonProps } from '@marketplace/secondary-nft-uikit/src/components/molecules/OptionButton/OptionButton'

import { NftServiceDetail, OfferServiceOffer } from '@services/secondary/data-contracts'

import ProfileActions from './profile/ProfileActions'
import ProfileHeader from './profile/ProfileHeader'
import ProfilePrice from './profile/ProfilePrice'
import ProfileSkeleton from './profile/ProfileSkeleton'
import { IProfileWordings, ProfileMode } from './profile/types'

interface INftProfile {
    storeName: string
    storeContractAddress: string
    nftName: string
    ownerQuantity?: number
    saleEnd: string
    saleEndOwner: string
    supply: number
    price: number
    priceCurrency?: string
    ownerListingPrice?: number
    ownerListingPriceCurrency?: string
    estimatePriceCurrency?: string
    nftType?: NftServiceDetail['token_standard']
    isListing?: boolean
    isCanBuy?: boolean
    ownerBy: string
    isHasOffer?: boolean
    isOwner?: boolean
    isOwnerListing?: boolean
    quantity: number
    walletAddress?: string
    offerDetail?: OfferServiceOffer
    maxInputBuy?: number
    loading: boolean
    onClickBuyNow?: () => void
    onClickMakeOffer?: () => void
    onClickListing?: () => void
    onClickCancelListing?: () => void
    onClickAcceptOffer?: () => void
    onClickCart?: () => void
    cartButtonType?: IOptionButtonProps['type']
    onTransfer?: () => void
    onClickShare?: () => void
    onChangeBuyQuantity?: (value: number) => void
    wordings: IProfileWordings
    isBurn: boolean
    disabledCart: boolean
    dataTestID: IOptionButtonProps['dataTestID']
}

/** Summary card on the NFT detail page: name, owner, price and the buy / sell actions. */
const Profile = (props: INftProfile) => {
    const { nftType, isOwner = false, ownerQuantity = 0, walletAddress, supply, price, isListing, loading, wordings } = props
    const [mode, setMode] = useState<ProfileMode>('sell')
    const isOwnerSellView = nftType === 'kap1155' && mode === 'sell'

    // ERC-1155 viewers who own nothing start on (and stay on) the buy side
    useEffect(() => {
        setMode(nftType === 'kap1155' && !isOwner ? 'buy' : 'sell')
    }, [isOwner, nftType, ownerQuantity])

    const saleEndText = isOwnerSellView ? props.saleEndOwner : props.saleEnd
    const ownerBy = isOwnerSellView && ownerQuantity ? walletAddress?.toLowerCase() || '-' : props.ownerBy
    const hideActions = (!isOwner && isOwnerSellView && supply > 1) || props.isBurn

    return (
        <div className='p-spacing-3xl  bg-colors-component-buttons-secondary-foreground-hover flex w-full flex-col rounded-2xl'>
            <ProfileHeader
                isOwner={isOwner}
                nftName={props.nftName}
                onClickShare={props.onClickShare}
                onTransfer={props.onTransfer}
                ownerBy={ownerBy}
                ownerQuantity={ownerQuantity}
                storeContractAddress={props.storeContractAddress}
                storeName={props.storeName}
                walletAddress={walletAddress}
                wordings={wordings}
            />

            {isListing && saleEndText && (
                <div className='mobile:hidden tablet:hidden mt-spacing-xl desktop:mt-spacing-3xl flex flex-row items-center gap-1'>
                    <FontAwesomeIcon
                        className='w-4'
                        icon={faClock}
                        mask={faSquareFull}
                        style={{
                            backgroundImage: 'linear-gradient(135deg,#00b359 0%,#1596e4 100%)',
                            color: 'var(--colors-background-primary)'
                        }}
                    />
                    <span className='typo-body3-semi text-colors-text-primary'>{saleEndText}</span>
                </div>
            )}

            <div className='border-colors-border-primary mt-spacing-xl desktop:mt-spacing-3xl w-full border-t border-dashed' />

            {nftType === 'kap1155' && isOwner && !loading && supply > 1 && (
                <div className='mt-spacing-xl desktop:mt-spacing-3xl flex w-full justify-between'>
                    <ButtonGroup
                        activeTab={mode}
                        onChange={(e) => setMode(e.key as ProfileMode)}
                        tabs={[
                            { key: 'sell', name: wordings?.sell },
                            { key: 'buy', name: wordings?.buy }
                        ]}
                        tabsWidthClassName='w-[48px]'
                    />
                    <div className='typo-body3-med text-colors-text-secondary'>
                        {walletAddress && `${wordings.owned} : ${ownerQuantity}`}
                    </div>
                </div>
            )}

            {loading ? (
                <ProfileSkeleton showModeSwitch={nftType === 'kap1155' && isOwner} showPrice={Boolean(price)} />
            ) : (
                <>
                    {Boolean(price) && (
                        <ProfilePrice
                            estimatePriceCurrency={props.estimatePriceCurrency}
                            isHasOffer={props.isHasOffer}
                            isListing={isListing}
                            isOwner={isOwner}
                            maxInputBuy={props.maxInputBuy}
                            mode={mode}
                            nftType={nftType}
                            offerDetail={props.offerDetail}
                            onChangeBuyQuantity={props.onChangeBuyQuantity}
                            ownerListingPrice={props.ownerListingPrice}
                            ownerListingPriceCurrency={props.ownerListingPriceCurrency}
                            price={price}
                            priceCurrency={props.priceCurrency}
                            supply={supply}
                            wordings={wordings}
                        />
                    )}
                    {!hideActions && (
                        <div className='gap-spacing-xl desktop:flex-nowrap tablet:flex-nowrap mt-spacing-xl desktop:mt-spacing-3xl flex w-full flex-wrap justify-between'>
                            <ProfileActions
                                cartButtonType={props.cartButtonType}
                                dataTestID={props.dataTestID}
                                disabledCart={props.disabledCart}
                                isCanBuy={props.isCanBuy}
                                isHasOffer={props.isHasOffer}
                                isListing={isListing}
                                isOwner={isOwner}
                                isOwnerListing={props.isOwnerListing}
                                mode={mode}
                                nftType={nftType}
                                offerDetail={props.offerDetail}
                                onClickAcceptOffer={props.onClickAcceptOffer}
                                onClickBuyNow={props.onClickBuyNow}
                                onClickCancelListing={props.onClickCancelListing}
                                onClickCart={props.onClickCart}
                                onClickListing={props.onClickListing}
                                onClickMakeOffer={props.onClickMakeOffer}
                                ownerQuantity={ownerQuantity}
                                quantity={props.quantity}
                                walletAddress={walletAddress}
                                wordings={wordings}
                            />
                        </div>
                    )}
                </>
            )}
        </div>
    )
}

export default Profile

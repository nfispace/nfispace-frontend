import dynamic from 'next/dynamic'

import { IOptionButtonProps } from '@marketplace/secondary-nft-uikit/src/components/molecules/OptionButton/OptionButton'

import { isSameAddress } from '@hooks/nft-detail/nftDetailHelpers'
import { OfferServiceOffer } from '@services/secondary/data-contracts'

import { IProfileWordings, ProfileMode } from './types'

const Button = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Button/Button'))
const ButtonWithCart = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/molecules/ButtonWithCart/ButtonWithCart')
)

const HALF_WIDTH = 'w-full desktop:w-1/2'

interface IProfileActionsProps {
    mode: ProfileMode
    nftType?: string
    isOwner: boolean
    isOwnerListing?: boolean
    isListing?: boolean
    isHasOffer?: boolean
    isCanBuy?: boolean
    quantity: number
    ownerQuantity: number
    offerDetail?: OfferServiceOffer
    walletAddress?: string
    cartButtonType?: IOptionButtonProps['type']
    disabledCart: boolean
    dataTestID: IOptionButtonProps['dataTestID']
    onClickBuyNow?: () => void
    onClickCart?: () => void
    onClickMakeOffer?: () => void
    onClickListing?: () => void
    onClickCancelListing?: () => void
    onClickAcceptOffer?: () => void
    wordings: IProfileWordings
}

/** Buy / sell buttons for the summary card. Which ones show depends on ownership, token standard and mode. */
const ProfileActions = (props: IProfileActionsProps) => {
    const { mode, nftType, isOwner, isOwnerListing, isListing, isHasOffer, quantity, ownerQuantity, wordings } = props

    const cancelListingButton = (
        <Button
            childrenClassName='typo-body2-semi'
            customWidth={HALF_WIDTH}
            onClick={props.onClickCancelListing}
            type='secondary foreground hover'
        >
            {wordings?.cancelListing}
        </Button>
    )

    const listingButton = (
        <Button
            childrenClassName='typo-body2-semi'
            customWidth={HALF_WIDTH}
            disabled={isOwner && ownerQuantity <= 0}
            onClick={props.onClickListing}
            type='primary'
        >
            {wordings?.listing}
        </Button>
    )

    const acceptOfferButton = (
        <Button
            childrenClassName='typo-body2-semi'
            customWidth={HALF_WIDTH}
            disabled={isSameAddress(props.offerDetail?.from, props.walletAddress) || !props.offerDetail?.is_enough_balance}
            onClick={props.onClickAcceptOffer}
            type='secondary foreground hover'
        >
            {wordings?.acceptOffer}
        </Button>
    )

    const makeOfferButton = (
        <Button
            childrenClassName='typo-body2-semi'
            customWidth={HALF_WIDTH}
            onClick={props.onClickMakeOffer}
            type='secondary foreground hover'
        >
            {wordings?.makeOffer}
        </Button>
    )

    const buyNowButton = (
        <ButtonWithCart
            cartButtonType={props.cartButtonType}
            customWidth={HALF_WIDTH}
            dataTestID={props.dataTestID}
            disabled={!props.isCanBuy}
            disabledCart={props.disabledCart}
            onClick={props.onClickBuyNow}
            onClickCart={props.onClickCart}
            wordings={{
                label: wordings?.buyNow,
                cartDisabled: wordings?.cartDisabled,
                tooltip: wordings?.tooltipCart
            }}
        />
    )

    const sellActions = isOwnerListing ? (
        cancelListingButton
    ) : (
        <>
            {listingButton}
            {isHasOffer && acceptOfferButton}
        </>
    )

    const buyActions = isListing ? (
        <>
            {buyNowButton}
            {makeOfferButton}
        </>
    ) : (
        makeOfferButton
    )

    if (nftType === 'kap721') {
        return isOwner ? sellActions : buyActions
    }

    if (nftType === 'kap1155') {
        if (mode === 'sell') {
            return isOwner ? sellActions : null
        }
        if (isOwner) {
            // An owner can only buy or offer on copies held by other wallets
            const hasOthersSupply = quantity > ownerQuantity
            return (
                <>
                    {isListing && hasOthersSupply && buyNowButton}
                    {hasOthersSupply && makeOfferButton}
                </>
            )
        }
        return buyActions
    }

    return null
}

export default ProfileActions

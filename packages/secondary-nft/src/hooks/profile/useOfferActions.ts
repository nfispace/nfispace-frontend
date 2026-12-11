import { useState } from 'react'

import { OfferServiceOffer, OfferServiceReceiveOffer } from '@services/secondary/data-contracts'
import { minusFloat, multiplyFloat } from '@helpers/calculate-float-helper'
import { useGetfeePercentByTokenAddressContract } from '@hooks/contract/platform-fee/usePlatformFeeContract'
import useAccept from '@hooks/useAcceptOffer'
import useCancel from '@hooks/useCancelOffer'

type TOfferFlow = 'accept' | 'cancel'

/**
 * Accept-offer and cancel-offer flows for the profile offer tables. Both share one
 * `currentFlow` so only one flow's modals are active at a time.
 */
const useOfferActions = () => {
    const { onRequest: onRequestGetPlatformFee } = useGetfeePercentByTokenAddressContract()

    const [currentFlow, setCurrentFlow] = useState<TOfferFlow>()
    const accept = useAccept({ currentFlow, setCurrentFlow })
    const cancel = useCancel({ currentFlow, setCurrentFlow })

    const openCancel = (item: OfferServiceOffer) => {
        cancel.openCancelModal({
            name: item?.nft_name,
            src: item?.nft_image,
            collectionName: '',
            quantity: item?.quantity,
            offerPrice: item?.offer_price,
            offerID: item?.id,
            marketVersion: item?.market_version
        })
    }

    /** Looks up the collection's platform fee first; the seller's earning is shown net of platform and royalty fees. */
    const openAccept = async (item: OfferServiceReceiveOffer) => {
        const platformFee = await onRequestGetPlatformFee({ address: item?.contract_address })

        const offerPrice = item?.offer_price?.price
        const totalPrice = minusFloat([
            multiplyFloat([offerPrice, item?.quantity]),
            multiplyFloat([offerPrice, item?.quantity, Number(platformFee) / 100]),
            multiplyFloat([offerPrice, item?.quantity, item?.royalty_fee / 100])
        ])

        if (!platformFee) {
            accept.openErrorModal()
            return
        }
        accept.openAcceptModal({
            name: item?.nft_name,
            src: item?.nft_image,
            collectionName: item?.collection_name,
            quantity: item?.quantity,
            offerPrice,
            platformFee: Number(platformFee),
            royaltyFee: item?.royalty_fee,
            total: Number(totalPrice),
            symbol: item?.symbol,
            offerID: item?.id,
            offerContractAddress: item?.contract_address,
            marketVersion: item?.market_version
        })
    }

    return { currentFlow, accept, cancel, openAccept, openCancel }
}

export type TOfferActions = ReturnType<typeof useOfferActions>

export default useOfferActions

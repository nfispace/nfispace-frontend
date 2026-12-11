import { useSelector } from 'react-redux'

import { ISignMessageProps } from '@helpers/sign-message-data'
import { withSignatureTimeout, withTimeout } from '@helpers/transaction-helper'
import { useGetIsApprovedForAllContract, useSetApprovalForAllContract } from '@hooks/contract/kap/useKAP'
import { useCreateListing } from '@hooks/swr-api/listingApi'
import { useIsWeb3Wallet } from '@hooks/useIsWeb3Wallet'
import { IUseListingNftProps, useListingNft } from '@hooks/useNftFlow'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { signMessage } from '@utils/ethers-helpers'
import { getNFTOperatorAddress } from '@utils/get-login-info'
import { env } from '@lib/env'

import { IFlowErrorMessage, INftFlowParams, toContractNftType } from './nftDetailHelpers'
import { useTransactionFeedback } from './useTransactionFeedback'

type ListingPayload = IUseListingNftProps['payload']

interface IUseListingFlowParams extends INftFlowParams {
    platformFee: number
}

export const useListingFlow = ({ nftDetail, refreshData, currentFlow, setCurrentFlow, platformFee }: IUseListingFlowParams) => {
    const { walletAddress, loginType } = useSelector(appSelectorAuthenicationData)
    const isWeb3Wallet = useIsWeb3Wallet()
    const { flowListing, setFlowListing } = useListingNft()
    const { createListingTrigger } = useCreateListing()
    const { onRequest: onRequestGetIsApprovedForAll } = useGetIsApprovedForAllContract()
    const { onRequest: onRequestSetApprovalForAll } = useSetApprovalForAllContract()
    const { occurredWording, unsettledWording } = useTransactionFeedback()

    const closeModal = (process: IUseListingNftProps['process']) => {
        setFlowListing((f) => ({ ...f, process, isVisibleModal: false }))
    }

    const showError = (errorMessage: IFlowErrorMessage) => {
        setFlowListing((f) => ({ ...f, process: 'error', isVisibleModal: true, errorMessage }))
    }

    const open = () => {
        setFlowListing((f) => ({ ...f, process: 'listing', isVisibleModal: true }))
        setCurrentFlow('flowListing')
    }

    const closeListingModal = () => {
        if (currentFlow === 'flowListing') {
            closeModal('listing')
        }
    }

    const createListing = async (payload: ListingPayload) => {
        setFlowListing((f) => ({ ...f, process: 'loading', isVisibleModal: true, payload }))

        try {
            const operator = await getNFTOperatorAddress()
            const isApprovedForAll = await onRequestGetIsApprovedForAll({
                contractAddress: nftDetail?.detail?.contract_address,
                owner: walletAddress,
                operator
            })

            if (!isApprovedForAll) {
                await withTimeout(
                    onRequestSetApprovalForAll({
                        contractAddress: nftDetail?.detail?.contract_address,
                        operator,
                        approved: true
                    })
                )
            }

            const startListingTime = `${(+Date.now() / 1000).toFixed()}`
            const listingSignaturePayload: ISignMessageProps = {
                signMessageType: 'listing',
                owner: walletAddress,
                nftType: toContractNftType(nftDetail),
                nftTokenAddress: nftDetail?.detail?.contract_address,
                nftTokenId: nftDetail?.detail?.token_id,
                amount: payload?.quantity?.toString(),
                kap20TokenAddress: payload?.currency?.address,
                price: `${payload?.price}`,
                startTime: startListingTime,
                endTime: payload?.date?.unix,
                isV2: env.LISTING_MARKET_VERSION === '2'
            }

            // Signature budget, so a wallet that goes quiet isn't reported as a transaction still on its way
            const signature = await withSignatureTimeout(signMessage(listingSignaturePayload, loginType))

            if (!signature) {
                showError(occurredWording())
                return
            }

            try {
                await createListingTrigger({
                    wallet_type: loginType?.toLowerCase(),
                    currency_id: payload?.currency?.id,
                    end_time: Number(payload?.date?.unix),
                    market_version: env.LISTING_MARKET_VERSION,
                    nft_id: nftDetail?.id,
                    platform_fee: platformFee,
                    price: payload?.price,
                    quantity: payload?.quantity,
                    royalty_fee: nftDetail?.royalty_fee,
                    start_time: Number(startListingTime),
                    signature: signature
                })
                refreshData()
                setFlowListing((f) => ({ ...f, process: 'listingSuccessful', isVisibleModal: true }))
            } catch {
                showError(occurredWording())
            }
        } catch (error) {
            showError(unsettledWording(error))
        }
    }

    const submitListing = (
        price: number,
        currency: ListingPayload['currency'],
        quantity: number,
        date: ListingPayload['date']
    ) => {
        if (currentFlow === 'flowListing' && isWeb3Wallet) {
            createListing({ price, currency, quantity, date })
        }
    }

    return { flowListing, open, closeListingModal, submitListing, closeModal }
}

export type ListingFlow = ReturnType<typeof useListingFlow>

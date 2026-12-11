import { useSelector } from 'react-redux'

import { ISubmitValue } from '@marketplace/secondary-nft-uikit/src/components/organisms/MakeOfferModal/MakeOfferModal'

import { withSignatureTimeout, withTimeout } from '@helpers/transaction-helper'
import {
    useGetMultiCurrencyAllowanceContract,
    useSetMultiCurrencyApproveContract
} from '@hooks/contract/multi-currency/useMultiCurrencyContract'
import { useMakeOfferApi } from '@hooks/swr-api/offerApi'
import { useIsWeb3Wallet } from '@hooks/useIsWeb3Wallet'
import { IUseOfferNft, useOfferNft } from '@hooks/useNftFlow'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { signMessage } from '@utils/ethers-helpers'
import { getTransferRouterSpender } from '@utils/get-login-info'
import { env } from '@lib/env'

import { IFlowErrorMessage, INftFlowParams, toContractNftType } from './nftDetailHelpers'
import { useTransactionFeedback } from './useTransactionFeedback'

interface IUseMakeOfferFlowParams extends INftFlowParams {
    getCurrencyContract: (idOrSymbol: string) => string
    refreshTokenBalances: () => void
}

export const useMakeOfferFlow = ({
    nftDetail,
    refreshData,
    setCurrentFlow,
    getCurrencyContract,
    refreshTokenBalances
}: IUseMakeOfferFlowParams) => {
    const { walletAddress, loginType } = useSelector(appSelectorAuthenicationData)
    const isWeb3Wallet = useIsWeb3Wallet()
    const { flowOffer, setFlowOffer } = useOfferNft()
    const { onRequest: onRequestGetAllowance } = useGetMultiCurrencyAllowanceContract()
    const { onRequest: onRequestSetApproveAllowance } = useSetMultiCurrencyApproveContract()
    const { makeOfferTrigger } = useMakeOfferApi()
    const { occurredWording, unsettledWording } = useTransactionFeedback()

    const closeModal = (process: IUseOfferNft['process']) => {
        setFlowOffer((f) => ({ ...f, process, isVisibleModal: false }))
    }

    const showError = (errorMessage: IFlowErrorMessage) => {
        setFlowOffer((f) => ({ ...f, process: 'error', isVisibleModal: true, errorMessage }))
    }

    const open = () => {
        refreshTokenBalances()
        setFlowOffer((f) => ({ ...f, process: 'offer', isVisibleModal: true }))
        setCurrentFlow('flowOffer')
    }

    const makeOffer = async (offerPayload: IUseOfferNft['payload'], value: ISubmitValue) => {
        try {
            setFlowOffer((f) => ({ ...f, process: 'loading', isVisibleModal: true }))

            const currencyContract = getCurrencyContract(offerPayload?.currency_id)
            const spender = await getTransferRouterSpender()
            const allowance = await onRequestGetAllowance({ tokenAddress: currencyContract, owner: walletAddress, spender })

            if (+allowance === 0 || +value?.price * value?.quantity > +allowance) {
                const approvedAmount = (await withTimeout(
                    onRequestSetApproveAllowance({ tokenAddress: currencyContract, owner: walletAddress, spender })
                )) as number
                if (+value?.price * value?.quantity > approvedAmount) {
                    showError(occurredWording())
                }
            }

            // Signature budget rather than the transaction one: nothing is submitted here, so a
            // timeout must not be reported as a transaction the user can come back and check on.
            const signature = await withSignatureTimeout(
                signMessage(
                    {
                        signMessageType: 'offer',
                        owner: walletAddress,
                        nftType: toContractNftType(nftDetail),
                        nftTokenAddress: nftDetail?.detail?.contract_address,
                        nftTokenId: nftDetail?.detail?.token_id,
                        amount: `${offerPayload?.quantity}`,
                        kap20TokenAddress: value?.currencyAddress,
                        price: `${offerPayload?.price}`,
                        startTime: `${offerPayload?.start_time}`,
                        endTime: `${offerPayload?.end_time}`,
                        // No offer row exists yet when creating one, so FE and BE agree on the
                        // version new offers are signed with through the same env convention
                        isV2: env.OFFER_MARKET_VERSION === '2'
                    },
                    loginType
                )
            )

            const payload: IUseOfferNft['payload'] = {
                ...offerPayload,
                wallet_type: loginType?.toLowerCase(),
                signature: signature as string,
                market_version: env.OFFER_MARKET_VERSION
            }

            setFlowOffer((f) => ({ ...f, payload }))

            // A refused offer throws ApiError, which the catch below words as "an error occurred".
            await makeOfferTrigger(payload)
            await refreshData()
            setFlowOffer((f) => ({ ...f, process: 'offerSuccessful', isVisibleModal: true }))
        } catch (error) {
            showError(unsettledWording(error))
        }
    }

    const submitOffer = (value: ISubmitValue) => {
        const offerPayload: IUseOfferNft['payload'] = {
            currency_id: value?.currencyId,
            end_time: value?.endTime,
            nft_id: nftDetail?.id,
            price: value?.price,
            quantity: value?.quantity,
            start_time: value?.startTime,
            wallet_type: ''
        }

        if (isWeb3Wallet) {
            makeOffer(offerPayload, value)
        }
    }

    return { flowOffer, open, submitOffer, closeModal }
}

export type MakeOfferFlow = ReturnType<typeof useMakeOfferFlow>

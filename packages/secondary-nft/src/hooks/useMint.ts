import useTranslation from 'next-translate/useTranslation'
import { Dispatch, SetStateAction, useState } from 'react'
import { useSelector } from 'react-redux'

import { type TOverviewTabFlow } from '@components/collection-detail/OverviewTab'
import { isTransactionPendingError, waitForTransaction, withTimeout } from '@helpers/transaction-helper'
import { getSignerAndDetectNetwork } from '@helpers/web3-helper'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { appSelectorMultiCurrencyAddress } from '@redux/slice/token-address/multiCurrencyAddressSlice'
import { getTransferRouterSpender } from '@utils/get-login-info'
import { ApiError } from '@lib/api'

import {
    useGetMultiCurrencyAllowanceContract,
    useSetMultiCurrencyApproveContract
} from './contract/multi-currency/useMultiCurrencyContract'
import { TNftDropSubmitMintPayload, usePostSubmitMintApi } from './swr-api/nftDropApi'
import { useGetTransaction } from './swr-api/transactionApi'
import useConnectWallet from './useConnectWallet'
import useGetUserMultiCurrencyBalance from './useGetUserMultiCurrencyBalance'
import { useIsWeb3Wallet } from './useIsWeb3Wallet'

interface IUseMintProps {
    currentflow: TOverviewTabFlow
    setCurrentFlow: Dispatch<SetStateAction<TOverviewTabFlow>>
    setTriggerDropEventUpdate: Dispatch<SetStateAction<boolean>>
}

interface IFlowMintState {
    process: 'mint' | 'loading' | 'error' | 'mintSuccess'
    isVisibleModal?: boolean
    roundDetails: IRoundDetails
    errorMessage?: {
        title: string
        message: string
    }
}

interface IRoundDetails {
    roundId: string
    quantity: number
    symbol: string
    totalPrice: number
}

const useMint = (props: IUseMintProps) => {
    const { currentflow, setCurrentFlow, setTriggerDropEventUpdate } = props
    const { isLoggedIn, loginType, walletAddress } = useSelector(appSelectorAuthenicationData)
    const { toggleSelectWalletModal } = useConnectWallet()
    const { mutateMultiCurrencyUserBalance } = useGetUserMultiCurrencyBalance()
    const { onRequest: onRequestSetMultiCurrencyApproveAllowance } = useSetMultiCurrencyApproveContract()
    const { multiCurrencyAddress } = useSelector(appSelectorMultiCurrencyAddress)
    const isWeb3Wallet = useIsWeb3Wallet()
    const { t } = useTranslation()
    const initialFlowMintState: IFlowMintState = {
        process: 'mint',
        isVisibleModal: false,
        roundDetails: undefined
    }
    const { onRequest: onRequestGetMultiCurrencyAllowance } = useGetMultiCurrencyAllowanceContract()

    const [flowMint, setFlowMint] = useState<IFlowMintState>(initialFlowMintState)
    const { trigger: postSubmitMintTrigger } = usePostSubmitMintApi()
    const { getTransactionTrigger } = useGetTransaction()

    const openMintModal = (roundDetails: IRoundDetails) => {
        if (isLoggedIn) {
            setCurrentFlow('minting')
            mutateMultiCurrencyUserBalance()
            setFlowMint((f) => {
                return { ...f, process: 'mint', isVisibleModal: true, roundDetails }
            })
        } else {
            toggleSelectWalletModal()
        }
    }

    const resetToInitialFlowMintState = () => {
        if (currentflow === 'minting') {
            setFlowMint(initialFlowMintState)
        }
    }

    const catchError = (errorCode: number): never => {
        if (errorCode === 1004) {
            throw new Error('Resource not found')
        } else {
            throw new Error('POST submit mint error')
        }
    }

    const setError = (errorMessage: string) => {
        switch (errorMessage) {
            case 'Resource not found':
                setFlowMint((f) => ({
                    ...f,
                    process: 'error',
                    errorMessage: {
                        title: t('secondary:DROP_MINT_ENDED2'),
                        message: t('secondary:ERROR_MINT_ENDED_DESC')
                    },
                    isVisibleModal: true
                }))
                break
            default:
                setFlowMint((f) => ({
                    ...f,
                    process: 'error',
                    errorMessage: {
                        title: t('secondary:ERROR_MINT_FAILED'),
                        message: t('secondary:ERROR_STH_WENT_WRONG_PLS_TRY_AGAIN')
                    },
                    isVisibleModal: true
                }))
        }
    }

    // Noted : a mint that left our hands but never came back is not a failed mint --
    // it may still be on chain, so it is not reported as one.
    const setPending = () => {
        setFlowMint((f) => ({
            ...f,
            process: 'error',
            errorMessage: {
                title: t('secondary:ERROR_TITLE_TRANSACTION_PENDING'),
                message: t('secondary:ERROR_MESSAGE_TRANSACTION_PENDING')
            },
            isVisibleModal: true
        }))
    }

    // Noted : replaces a bare setInterval that had no deadline -- a transaction that
    // never settled left the loading modal spinning with no way out but a reload. The
    // old fail branch also forgot to clear its own interval, so a failed mint kept
    // polling forever behind the error modal.
    const settleMintTransaction = async (txHash: string) => {
        try {
            const transaction = await waitForTransaction({ txHash, fetchStatus: getTransactionTrigger })
            if (transaction?.status === 'success') {
                setFlowMint((f) => ({ ...f, process: 'mintSuccess', isVisibleModal: true }))
            } else {
                setFlowMint((f) => ({ ...f, process: 'error', isVisibleModal: true }))
            }
        } catch (error) {
            if (isTransactionPendingError(error)) setPending()
            else setError('')
        }
    }

    const closeMintModal = () => {
        setFlowMint((f) => {
            return { ...f, process: 'mint', isVisibleModal: false }
        })
    }

    const closeMintModalRefresh = () => {
        setFlowMint((f) => {
            return { ...f, process: 'mint', isVisibleModal: false }
        })
        setTriggerDropEventUpdate((p) => !p)
    }

    const submitMintModal = async () => {
        if (isLoggedIn) {
            if (isWeb3Wallet) {
                handleSubmitMintWeb3Wallet()
            }
        } else {
            toggleSelectWalletModal()
        }
    }

    const handleSubmitMintWeb3Wallet = async () => {
        // Flow Submit mint (same as make offer)
        // Step 1. Get and set allownce
        // Step 2. Create signature
        // Step 3. Send signature to api /submit-mint/
        try {
            setFlowMint((f) => {
                return { ...f, process: 'loading', isVisibleModal: true }
            })

            const dateNow = Math.floor(Date.now() / 1000)

            const message =
                `${flowMint?.roundDetails?.roundId}${flowMint?.roundDetails?.quantity}${dateNow}${walletAddress}`?.toLowerCase()

            // Sign message
            const signer = await getSignerAndDetectNetwork(loginType)
            const signature = await signer.signMessage(message)

            const tokenAddress = multiCurrencyAddress?.[flowMint?.roundDetails?.symbol]

            // return error if token address not found
            if (!tokenAddress) {
                throw new Error('token address not found')
            }

            // Get and set allowance
            const transferRouterSpender = await getTransferRouterSpender()

            const getAllowance = await onRequestGetMultiCurrencyAllowance({
                owner: walletAddress,
                spender: transferRouterSpender,
                tokenAddress: tokenAddress
            })
            if (+getAllowance === 0 || +flowMint?.roundDetails?.totalPrice > +getAllowance) {
                // Noted : an approval prompt the wallet never answers hangs here,
                // before the trade below is even attempted.
                const setAllowance = await withTimeout(
                    onRequestSetMultiCurrencyApproveAllowance({
                        owner: walletAddress,
                        spender: transferRouterSpender,
                        tokenAddress: tokenAddress
                    })
                )
                if (+setAllowance === 0 || +flowMint?.roundDetails?.totalPrice > +setAllowance) {
                    throw new Error('allowance not enough')
                }
            }

            const mintPayload: TNftDropSubmitMintPayload = {
                drop_round_id: flowMint?.roundDetails?.roundId,
                quantity: flowMint?.roundDetails?.quantity,
                timestamp: dateNow,
                wallet_type: loginType?.toLowerCase(),
                signature
            }

            const submitMintRes = await postSubmitMintTrigger(mintPayload).catch((err: unknown) =>
                catchError(err instanceof ApiError ? err.data?.error_code : undefined)
            )

            if (submitMintRes?.tx_hash) {
                await settleMintTransaction(submitMintRes.tx_hash)
            } else {
                throw new Error()
            }
        } catch (error: any) {
            setError(error?.message)
        }
    }

    return {
        flowMint,
        openMintModal,
        resetToInitialFlowMintState,
        setFlowMint,
        closeMintModal,
        submitMintModal,
        closeMintModalRefresh
    }
}

export default useMint

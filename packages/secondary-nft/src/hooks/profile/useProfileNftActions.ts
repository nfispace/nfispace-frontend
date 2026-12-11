import dayjs from 'dayjs'
import useTranslation from 'next-translate/useTranslation'
import { useState } from 'react'
import { useSelector } from 'react-redux'

import {
    CurrencyType,
    INFTCardProps,
    IRarityBorder
} from '@marketplace/secondary-nft-uikit/src/components/organisms/NFTCard/NFTCard'

import { NftServiceNftResponse } from '@services/secondary/data-contracts'
import { multiplyFloat } from '@helpers/calculate-float-helper'
import { isTransactionPendingError, waitForTransaction, withTimeout } from '@helpers/transaction-helper'
import { useGetfeePercentByTokenAddressContract } from '@hooks/contract/platform-fee/usePlatformFeeContract'
import { useCurrencyList } from '@hooks/swr-api/currencyApi'
import { useGetTransaction } from '@hooks/swr-api/transactionApi'
import useBuy from '@hooks/useBuy'
import useCancelListing from '@hooks/useCancelListing'
import useConnectWallet from '@hooks/useConnectWallet'
import useGetNativeBalance from '@hooks/useGetNativeBalance'
import useGetUserMultiCurrencyBalance from '@hooks/useGetUserMultiCurrencyBalance'
import { useIsWeb3Wallet } from '@hooks/useIsWeb3Wallet'
import useListing, { IListingDetail } from '@hooks/useListing'
import useTransfer from '@hooks/useTransfer'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { IsEmpty } from '@utils/IsEmpty'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'

type TProfileNftFlow = 'listing' | 'editListing' | 'transfer' | 'cancelListing' | 'buynow'

type TNftStandard = 'kap721' | 'kap1155'
type TSrcType = 'IMAGE' | 'VIDEO' | 'IDENTICON'
type TSubmitListingArgs = Parameters<ReturnType<typeof useListing>['submitListingModal']>

const isSameAddress = (a?: string, b?: string) => a?.toLowerCase() === b?.toLowerCase()

const findMyListing = (detail: NftServiceNftResponse, walletAddress: string) =>
    detail?.listings?.find((list) => isSameAddress(list?.from, walletAddress))

const findMyOwnership = (detail: NftServiceNftResponse, walletAddress: string) =>
    detail?.nft_ownerships?.find((owner) => isSameAddress(owner?.wallet_address, walletAddress))

const toCheckoutDetail = (detail: NftServiceNftResponse): INFTCardProps['detail'] => ({
    listing: detail?.is_listing,
    nftId: detail?.id || '',
    tokenNo: detail?.token_id ? `${detail?.token_id}` : '',
    totalSupply: detail?.quantity || 0,
    image: detail?.image || '',
    name: detail?.name || '',
    isVerify: detail?.is_official,
    rarity: detail?.rarity as IRarityBorder['rarity'],
    price: {
        price: detail?.price ? statNumber(detail?.price?.price) : 0,
        currency: mappingCurrency(detail?.price?.price_currency) as CurrencyType,
        total: multiplyFloat([detail?.price?.price, detail?.list_remain]),
        lastSale: detail?.last_sale ? statNumber(detail?.last_sale?.price) : 0,
        lastSaleCurrency: mappingCurrency(detail?.last_sale?.price_currency) as CurrencyType
    },
    listId: detail?.list_id,
    nftType: detail?.token_standard.includes('1155') ? '1155' : '721',
    listRemain: detail?.list_remain
})

/**
 * The buy, transfer, listing and cancel-listing flows a profile NFT card can start,
 * sharing one `currentFlow` so only one flow's modals are active at a time.
 */
const useProfileNftActions = () => {
    const { t } = useTranslation()
    const { toggleSelectWalletModal } = useConnectWallet()
    const { walletAddress, isLoggedIn } = useSelector(appSelectorAuthenicationData)
    const isWeb3Wallet = useIsWeb3Wallet()
    const { data: currencyList } = useCurrencyList()
    const { multiCurrencyBalance, mutateMultiCurrencyUserBalance } = useGetUserMultiCurrencyBalance()
    const { nativeBalance } = useGetNativeBalance(walletAddress)
    const { onRequest: onRequestGetPlatformFee } = useGetfeePercentByTokenAddressContract()
    const { getTransactionTrigger } = useGetTransaction()

    const [currentFlow, setCurrentFlow] = useState<TProfileNftFlow>()
    const flowProps = { currentFlow, setCurrentFlow }
    const buy = useBuy(flowProps)
    const transfer = useTransfer(flowProps)
    const listing = useListing(flowProps)
    const cancelListing = useCancelListing(flowProps)

    const baseModalData = (detail: NftServiceNftResponse) => ({
        collectionName: detail?.collection_name || '',
        name: detail?.name || '',
        src: detail?.image || '',
        srcType: 'IMAGE' as TSrcType
    })

    const openListing = async (detail: NftServiceNftResponse) => {
        const platformFee = await onRequestGetPlatformFee({ address: detail?.contract_address })
        const defaultCurrency = currencyList[0]
        const listingDetail: IListingDetail = {
            ...baseModalData(detail),
            isVerify: detail?.is_official || false,
            ownedTotal: findMyOwnership(detail, walletAddress)?.quantity,
            nftContractAddress: detail?.contract_address,
            nftId: detail?.token_id,
            id: detail?.id,
            nftType: detail?.token_standard,
            kap20TokenAddress: defaultCurrency?.contract_address,
            price: 0,
            startTime: dayjs().unix().toString(),
            endTime: dayjs().add(3, 'day').unix().toString(),
            currency: { address: defaultCurrency?.contract_address, id: defaultCurrency?.id },
            royalty_fee: detail?.royalty_fee,
            platform_fee: Number(platformFee)
        }
        await listing.openListingModal(detail?.token_standard as TNftStandard, listingDetail)
    }

    /** Owners cancel or create a listing; everyone else goes to checkout. */
    const openCardAction = async (isOwner: boolean, detail: NftServiceNftResponse) => {
        const myListing = findMyListing(detail, walletAddress)

        if (isOwner && !IsEmpty(myListing)) {
            cancelListing.openCancelListingModal({ ...baseModalData(detail), listingId: myListing?.id }, myListing?.remain)
        }
        if (isOwner && IsEmpty(myListing)) {
            await openListing(detail)
        }
        if (!isOwner) {
            mutateMultiCurrencyUserBalance()
            buy.openCheckoutModal(toCheckoutDetail(detail), detail?.collection_name)
        }
    }

    const openTransfer = (detail: NftServiceNftResponse) => {
        const ownedQuantity = findMyOwnership(detail, walletAddress)?.quantity
        const remainNFT = ownedQuantity - (findMyListing(detail, walletAddress)?.remain || 0)

        if (remainNFT > 0 && isWeb3Wallet) {
            transfer.openTransferModal(detail?.token_standard as TNftStandard, {
                collectionName: detail?.collection_name,
                nftName: detail?.name,
                src: detail?.image || '',
                srcType: 'IMAGE',
                ownedTotal: remainNFT,
                nftContractAddress: detail?.contract_address,
                nftId: detail?.token_id,
                nftType: detail?.token_standard,
                quantity: 1,
                isVerify: detail?.is_official
            })
        } else {
            transfer.openDisclaimerIsListingModal()
        }
    }

    const showTransferError = (error?: unknown) => {
        transfer.openErrorModal(
            isTransactionPendingError(error)
                ? {
                      title: t('secondary:ERROR_TITLE_TRANSACTION_PENDING'),
                      message: t('secondary:ERROR_MESSAGE_TRANSACTION_PENDING')
                  }
                : {
                      title: t('secondary:ERROR_TITLE_OCCURRED'),
                      message: t('secondary:ERROR_MESSAGE_OCCURRED')
                  }
        )
    }

    const submitTransfer = async (toAddress: string, qty: number) => {
        if (!isLoggedIn) {
            toggleSelectWalletModal()
            return
        }
        try {
            // withTimeout rejects when the wallet accepts the request and goes quiet. That
            // is not a failed transfer (it may well be on chain), so it is reported as pending.
            const txHash = await withTimeout(transfer.submitTransferModal(toAddress, qty))
            if (!txHash) {
                showTransferError()
                return
            }
            try {
                // Bounded wait, so a transfer that never settles cannot leave the modal spinning forever.
                const transaction = await waitForTransaction({ txHash, fetchStatus: getTransactionTrigger })
                if (transaction?.status === 'success') {
                    transfer.setFlowTransfer((f) => ({
                        ...f,
                        process: 'transferSuccessful',
                        isVisibleModal: true,
                        transferDetail: { ...f?.transferDetail, quantity: qty },
                        transactionDetail: { ...f?.transactionDetail, txHash: txHash || '' }
                    }))
                } else {
                    showTransferError()
                }
            } catch (error) {
                showTransferError(error)
            }
        } catch (error) {
            showTransferError(error)
        }
    }

    const submitListing = (...[price, currency, quantity, date]: TSubmitListingArgs) => {
        if (currentFlow !== 'listing') return
        const payload = listing.flowListing.payloadSignature
        // Field names and order must match the deployed contract's EIP-712 listing type.
        listing.submitListingModal(price, currency, quantity, date, {
            signMessageType: 'listing',
            owner: walletAddress,
            nftType: payload?.nftType,
            nftTokenAddress: payload?.nftTokenAddress,
            nftTokenId: payload?.nftTokenId,
            amount: payload?.amount,
            kap20TokenAddress: payload?.kap20TokenAddress,
            price: payload?.price,
            startTime: payload?.startTime,
            endTime: payload?.endTime
        })
    }

    return {
        currentFlow,
        currencyList,
        multiCurrencyBalance,
        nativeBalance,
        buy,
        transfer,
        listing,
        cancelListing,
        openCardAction,
        openTransfer,
        submitTransfer,
        submitListing
    }
}

export type TProfileNftActions = ReturnType<typeof useProfileNftActions>

export default useProfileNftActions

import dayjs from 'dayjs'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { usePathname } from 'next/navigation'
import { useRouter } from 'next/router'
import React, { useEffect, useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { multiplyFloat } from '@helpers/calculate-float-helper'
import useEstimateMultiCurrency from '@hooks/useEstimateMultiCurrency'
import useGetUserMultiCurrencyBalance from '@hooks/useGetUserMultiCurrencyBalance'
import useMint from '@hooks/useMint'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { appSelectorNftDrop, setDropStatus, updateMintingAmount } from '@redux/slice/nft-drop/nftDropSlice'
import statNumber from '@utils/statNumber'
import { TFormattedNftDropServiceNftDropResponse } from '@services/secondary/types'
import { NftDropApiAPIGetWhitelistAddressResponse } from '@services/secondary/data-contracts'
import { WRAPPED_NATIVE_SYMBOL } from '@constants/chain'

import { TOverviewTabFlow } from './OverviewTab'

const LoadingModal = dynamic(import('@marketplace/secondary-nft-uikit/src/components/organisms/LoadingModal/LoadingModal'))
const MintButtonStageSkeleton = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/molecules/MintButtonStageSkeleton/MintButtonStageSkeleton')
)
const MintModal = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/MintModal/MintModal'), {
    ssr: false
})
const MintSuccessModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MintSuccessModal/MintSuccessModal'),
    { ssr: false }
)
const ProgressBar = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/ProgressBar/ProgressBar'))
const MintButtonStage = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MintButtonStage/MintButtonStage'),
    {
        ssr: false,
        loading: () => <MintButtonStageSkeleton />
    }
)
const MintSchedule = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/MintSchedule/MintSchedule'),
    {
        ssr: false
    }
)
const NFTDropFooter = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/NFTDropFooter/NFTDropFooter'),
    { ssr: false }
)
const ErrorModal = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/ErrorModal/ErrorModal'), {
    ssr: false
})

interface IMintRoundSectionProps {
    formattedNftDropEventList: TFormattedNftDropServiceNftDropResponse
    nftDropWhitelistAddress: NftDropApiAPIGetWhitelistAddressResponse
    triggerDropEventUpdate: boolean
    collectionName: string
    setTriggerDropEventUpdate: React.Dispatch<React.SetStateAction<boolean>>
    isVerify: boolean
}

const MintRoundSection = (props: IMintRoundSectionProps) => {
    const { t } = useTranslation()
    const {
        formattedNftDropEventList,
        nftDropWhitelistAddress,
        triggerDropEventUpdate,
        collectionName,
        setTriggerDropEventUpdate,
        isVerify
    } = props
    const { convertCurrencyToUSD, multiCurrency } = useEstimateMultiCurrency()
    const { multiCurrencyBalance } = useGetUserMultiCurrencyBalance()
    const { liveDropEventRound, dropStatus } = useSelector(appSelectorNftDrop)
    const pathname = usePathname()
    const dispatch = useDispatch()
    const [currentFlow, setCurrentFlow] = useState<TOverviewTabFlow>()
    const router = useRouter()
    const { walletAddress, isLoggedIn } = useSelector(appSelectorAuthenicationData)

    const { flowMint, openMintModal, closeMintModal, submitMintModal, closeMintModalRefresh } = useMint({
        currentflow: currentFlow,
        setCurrentFlow: setCurrentFlow,
        setTriggerDropEventUpdate
    })

    const totalEstimateMintPrice = useMemo(() => {
        return convertCurrencyToUSD(liveDropEventRound?.total_minting_price, liveDropEventRound?.minting_price?.symbol) || ''
    }, [liveDropEventRound, multiCurrency])

    const totalMintingFee = useMemo(() => {
        return multiplyFloat([formattedNftDropEventList?.minting_fee?.fee, liveDropEventRound?.minting_amount || 0]) || 0
    }, [formattedNftDropEventList, liveDropEventRound])

    const totalEstimateMintingFee = useMemo(() => {
        return convertCurrencyToUSD(totalMintingFee, formattedNftDropEventList?.minting_fee?.symbol) || ''
    }, [totalMintingFee, formattedNftDropEventList?.minting_fee?.symbol, multiCurrency])

    const collectionItemTabPath = `${pathname}?tab=items`

    const onChangeMintingAmount = (amount: number) => {
        dispatch(updateMintingAmount(amount))
    }

    const handleViewCollection = () => {
        router.push(collectionItemTabPath)
    }

    const offsetFromUTC = useMemo(() => {
        return new Date().getTimezoneOffset() / 60
    }, [])

    const startTimeFirstRound = useMemo(() => {
        return dayjs.unix(formattedNftDropEventList?.drop_event_round?.[0]?.start_time)?.format('DD MMMM YYYY hh:mm A')
    }, [])

    const checkIfCurrentRoundSoldOut = () => {
        if (formattedNftDropEventList?.remaining < 1) {
            dispatch(setDropStatus('SOLD_OUT'))
        }
    }

    useEffect(() => {
        checkIfCurrentRoundSoldOut()
    }, [liveDropEventRound, triggerDropEventUpdate])

    const handleOpenMintModal = () => {
        openMintModal({
            roundId: liveDropEventRound?.round_id,
            quantity: liveDropEventRound?.minting_amount,
            symbol: liveDropEventRound?.minting_price?.symbol,
            totalPrice: liveDropEventRound?.total_minting_price
        })
    }

    const handleViewItem = () => {
        router.push(`/profile/${walletAddress}`)
    }

    const dropLimit = liveDropEventRound?.limit || 0

    const dropRemaining = liveDropEventRound?.remaining || 0

    const maxMintAmount = useMemo(() => {
        const unformattedMaxMintAmount = Math.min(dropRemaining, formattedNftDropEventList?.remaining || 0)
        return unformattedMaxMintAmount < 1 ? 1 : unformattedMaxMintAmount
    }, [dropRemaining, formattedNftDropEventList?.remaining])

    return (
        <>
            <div className=''>
                <div className=''>
                    <div className='flex w-full justify-center'>
                        <div className='tablet:gap-2 mobile:gap-8 flex w-full max-w-[880px] flex-col gap-6'>
                            <div className='mobile:absolute mobile:h-[56px] inset-0 z-[20] w-full'>
                                <ProgressBar
                                    dropStatus={dropStatus}
                                    minted={formattedNftDropEventList?.amount - formattedNftDropEventList?.remaining || 0}
                                    total={formattedNftDropEventList?.amount || 0}
                                    wordings={{
                                        minted: t('secondary:COMMON_MINTED'),
                                        of: t('secondary:COMMON_OF'),
                                        mintEnded: t('secondary:DROP_MINT_ENDED'),
                                        itemMinted: t('secondary:DROP_ITEMS_MINTED'),
                                        availableItem: t('secondary:DROP_AVAILABALE_ITEM')
                                    }}
                                />
                            </div>

                            <MintButtonStage
                                disabledMintButton={isLoggedIn && (dropRemaining < 1 || !liveDropEventRound)}
                                dropStatus={dropStatus}
                                estimate={{
                                    currency: '$',
                                    price: totalEstimateMintPrice
                                }}
                                isEligible={liveDropEventRound?.is_eligible}
                                isLimit={liveDropEventRound?.is_limit}
                                isLoggedIn={isLoggedIn}
                                maxMintAmount={maxMintAmount}
                                mint={{
                                    currency: liveDropEventRound?.minting_price?.symbol || WRAPPED_NATIVE_SYMBOL,
                                    price: statNumber(liveDropEventRound?.total_minting_price || 0),
                                    amount: liveDropEventRound?.minting_amount || 0,
                                    remaining: dropRemaining,
                                    limit: dropLimit
                                }}
                                onChangeMintingAmount={onChangeMintingAmount}
                                onClickMint={handleOpenMintModal}
                                onClickViewCollection={handleViewCollection}
                                tokenStandard={formattedNftDropEventList?.type?.toUpperCase() || ''}
                                wordings={{
                                    connectWalletButton: 'Conect Wallet',
                                    mintButton: 'Mint',
                                    mintEnd: t('secondary:DROP_MINT_ENDED'),
                                    mintEndDescription: 'The mint duration has ended',
                                    mintPrice: 'Mint Price',
                                    mintSoldOut: t('secondary:DROP_MINT_SOLD_OUT'),
                                    mintSoldOutescription: 'All items were minted',
                                    notEligible: t('secondary:DROP_NOT_ELIGIBLE'),
                                    allItemMinted: t('secondary:DROP_ALL_ITEM_MINTED'),
                                    mintingNowTitle: liveDropEventRound?.is_public_round
                                        ? t('secondary:DROP_PUBLIC_STAGE')
                                        : t('secondary:DROP_WHITELIST_SCHEDULE'),
                                    tokenStandard: 'Token Standard',
                                    viewCollectionButton: 'View Collection',
                                    remainingQuota: t('secondary:DROP_REMAINING_QUOTA'),
                                    mintDurationEnded: t('secondary:DROP_DURATION_ENDED'),
                                    mintStart: `${t('secondary:DROP_MINT_START')} ${startTimeFirstRound} GMT${
                                        offsetFromUTC < 0 ? '+' : '-'
                                    }${Math.abs(offsetFromUTC)}`
                                }}
                            />

                            {formattedNftDropEventList?.drop_event_round?.length > 0 && (
                                <MintSchedule
                                    dropEventRound={formattedNftDropEventList?.drop_event_round || []}
                                    dropStatus={dropStatus}
                                    isLoggedIn={isLoggedIn}
                                    nftDropWhitelistAddressItem={nftDropWhitelistAddress?.items || []}
                                    publicRoundRemaining={formattedNftDropEventList?.remaining || 0}
                                    triggerMintSchedule={triggerDropEventUpdate}
                                    wordings={{
                                        limitPerWallet: 'Limit per wallet',
                                        mintPrice: 'Mint price',
                                        title: 'Mint schedule',
                                        publicSchedule: t('secondary:DROP_PUBLIC_SCHEDULE'),
                                        eligible: t('secondary:COMMON_ELIGIBLE'),
                                        notEligible: t('secondary:COMMON_NOT_ELIGIBLE'),
                                        ended: t('secondary:COMMON_ENDED')
                                    }}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {flowMint?.process === 'mint' && flowMint?.isVisibleModal && (
                <MintModal
                    amount={liveDropEventRound?.minting_amount || 0}
                    collectionName={collectionName}
                    dropImage={formattedNftDropEventList?.image}
                    dropName={formattedNftDropEventList?.drop_name}
                    estimateMintingFeeUSD={totalEstimateMintingFee}
                    estimateTotalUSD={totalEstimateMintPrice}
                    isBalanceInsufficient={
                        (multiCurrencyBalance?.[liveDropEventRound?.minting_price?.symbol?.toUpperCase()] || 0) <
                        liveDropEventRound?.total_minting_price
                    }
                    isVerify={isVerify}
                    mintingFee={statNumber(totalMintingFee || 0)}
                    mintingFeeCurrency={formattedNftDropEventList?.minting_fee?.symbol}
                    onClose={closeMintModal}
                    onSubmit={submitMintModal}
                    termAndConditionLink={'/terms'}
                    title={t('secondary:COMMON_MINT')}
                    totalPrice={statNumber(liveDropEventRound?.total_minting_price || 0)}
                    totalPriceCurrency={liveDropEventRound?.minting_price?.symbol}
                    visible={flowMint?.process === 'mint' && flowMint?.isVisibleModal}
                    wordings={{
                        agreement: t('secondary:COMMON_CONDITION_AGREE'),
                        amount: t('secondary:COMMON_AMOUNT'),
                        cancel: t('secondary:COMMON_CANCEL'),
                        insufficientBalance: t('secondary:COMMON_INSUFFICIENT_BALANCE'),
                        mint: t('secondary:COMMON_MINT'),
                        mintingFee: t('secondary:DROP_MINTING_FEE'),
                        mintingPrice: t('secondary:COMMON_MINTING_PRICE')
                    }}
                />
            )}
            {liveDropEventRound?.is_eligible && liveDropEventRound?.remaining > 0 && dropStatus === 'MINTING_NOW' && (
                <NFTDropFooter
                    disabledMintButton={dropRemaining < 1 || !liveDropEventRound}
                    maxMintAmount={maxMintAmount}
                    mint={{
                        currency: liveDropEventRound?.minting_price?.symbol || WRAPPED_NATIVE_SYMBOL,
                        price: statNumber(liveDropEventRound?.total_minting_price || 0),
                        amount: liveDropEventRound?.minting_amount || 0,
                        remaining: dropRemaining
                    }}
                    onChangeMintingAmount={onChangeMintingAmount}
                    onClickMint={handleOpenMintModal}
                    wordings={{ mint: 'Mint', mintPrice: 'Mint Price' }}
                />
            )}
            {flowMint?.process === 'loading' && flowMint?.isVisibleModal && (
                <LoadingModal
                    canCloseFromOutside={false}
                    isShowCloseButton={false}
                    onClose={closeMintModal}
                    visible={flowMint?.process === 'loading' && flowMint?.isVisibleModal}
                    wordings={{
                        title: t('secondary:COMMON_LOADING'),
                        description: t('secondary:BLOCK_MODAL_DESCRIPTION')
                    }}
                />
            )}
            {flowMint?.process === 'mintSuccess' && flowMint?.isVisibleModal && (
                <MintSuccessModal
                    collectionLink={collectionItemTabPath}
                    itemCount={liveDropEventRound?.minting_amount}
                    onClose={closeMintModalRefresh}
                    onViewItem={handleViewItem}
                    tokenReceiveImage={formattedNftDropEventList?.image}
                    visible={flowMint?.process === 'mintSuccess' && flowMint?.isVisibleModal}
                    wordings={{
                        dropMintSuccessfulDesc: t('secondary:DROP_MINT_SUCCESSFUL_DESC', {
                            itemCount: liveDropEventRound?.minting_amount,
                            collectionName,
                            nft: liveDropEventRound?.minting_amount > 1 ? 'NFTs' : 'NFT',
                            totalPrice: liveDropEventRound?.total_minting_price,
                            currency: liveDropEventRound?.minting_price?.symbol
                        }),
                        dropMultiNftReceived: t('secondary:DROP_NFTS_RECEIVED'),
                        dropSingleNftReceived: t('secondary:DROP_NFT_RECEIVED'),
                        mintComplete: t('secondary:COMMON_YOUR_MINT_IS_COMPLETE'),
                        viewNft: t('secondary:COMMON_VIEW_NFT'),
                        viewNfts: t('secondary:COMMON_VIEW_NFTS')
                    }}
                />
            )}
            {flowMint?.process === 'error' && flowMint?.isVisibleModal && (
                <ErrorModal
                    canCloseFromOutside={false}
                    onClose={closeMintModalRefresh}
                    visible={flowMint?.process === 'error' && flowMint?.isVisibleModal}
                    wordings={{
                        title: flowMint?.errorMessage?.title || t('secondary:ERROR_MINT_FAILED'),
                        description: flowMint?.errorMessage?.message || t('secondary:ERROR_STH_WENT_WRONG_PLS_TRY_AGAIN'),
                        buttonLabel: t('secondary:COMMON_CLOSE')
                    }}
                />
            )}
        </>
    )
}

export default React.memo(MintRoundSection)

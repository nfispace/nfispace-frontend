import dynamic from 'next/dynamic'
import { useRouter } from 'next/router'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import { useGetNftDropEventListApi, useGetNftDropWhitelistAddressApi } from '@hooks/swr-api/nftDropApi'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { TLiveDropEventRound, clearLiveDropEventRound, setLiveDropEventRound } from '@redux/slice/nft-drop/nftDropSlice'
import { formatDropEventRound } from '@utils/nft-drop-helpers'
import { safeSetTimeout } from '@utils/safe-timeout'
import { NftDropServiceGetDropdescriptionList, NftDropServiceNftDropResponse } from '@services/secondary/data-contracts'

const Description = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Description/Description'))

const NFTShowcase = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/NFTShowcase/NFTShowcase'), {
    ssr: false
})
const MintRoundSection = dynamic(() => import('./MintRoundSection'))
const CollectionDetail = dynamic(() => import('@components/drop/CollectionDetail'))

const DescriptionSection = dynamic(() => import('@components/drop/DescriptionSection'))
const ImageTransform = dynamic(() => import('@marketplace/secondary-nft-uikit/src/helpers/imageTransformation'))

interface IOverviewTabProps {
    nftDropDescriptionItem: NftDropServiceGetDropdescriptionList
    nftDropEventData: NftDropServiceNftDropResponse
    hasOverview: boolean
    collectionName: string
    isVerify: boolean
}

export type TOverviewTabFlow = 'minting'

const OverviewTab = (props: IOverviewTabProps) => {
    const { nftDropDescriptionItem, nftDropEventData, hasOverview, collectionName, isVerify } = props
    const [triggerDropEventUpdate, setTriggerDropEventUpdate] = useState<boolean>(false)
    const router = useRouter()

    const { walletAddress } = useSelector(appSelectorAuthenicationData)
    const dispatch = useDispatch()

    const { data: nftDropEventList, mutate: mutateNftDropEventList } = useGetNftDropEventListApi({
        contractAddress: hasOverview ? (router?.query?.id as string) : null,
        defaultData: nftDropEventData
    })

    // A round starting or ending flips the trigger; the event list is re-read then, not on mount.
    const isFirstDropEventUpdate = useRef(true)
    useEffect(() => {
        if (isFirstDropEventUpdate.current) {
            isFirstDropEventUpdate.current = false
            return
        }
        mutateNftDropEventList()
    }, [triggerDropEventUpdate])

    const formattedNftDropEventList = useMemo(() => {
        if (nftDropEventList) {
            return {
                ...nftDropEventList,
                drop_event_round: formatDropEventRound(nftDropEventList?.drop_event_round)
            }
        }
        return null
    }, [nftDropEventList])

    const { data: nftDropWhitelistAddress } = useGetNftDropWhitelistAddressApi({
        walletAddress,
        roundIds: nftDropEventData?.drop_event_round?.map((val) => val?.round_id),
        triggerDropEventUpdate
    })

    const onSetLiveDropEventRound = () => {
        const currentTime = Date?.now() / 1000
        const liveRound =
            formattedNftDropEventList?.drop_event_round?.filter(
                (item) =>
                    (currentTime >= item?.start_time && currentTime <= (item?.end_time || 0)) ||
                    (!item?.end_time && currentTime > item?.start_time)
            )?.[0] || null
        if (liveRound) {
            const matchedRound = nftDropWhitelistAddress?.items?.find((val) => val?.round_id === liveRound?.round_id)
            const formattedLiveRound: TLiveDropEventRound = {
                ...liveRound,
                total_minting_price: liveRound?.minting_price?.price || 0,
                minting_amount: 1,
                remaining: matchedRound?.remaining < 0 ? 0 : matchedRound?.remaining || 0,
                is_eligible: liveRound?.is_public_round ? true : !!matchedRound,
                limit: liveRound?.limit || 0
            }
            dispatch(setLiveDropEventRound(formattedLiveRound))
        } else {
            dispatch(clearLiveDropEventRound())
        }
    }

    const updateEventList = () => {
        const currentTime = Date?.now() / 1000

        const notEndedRounds = formattedNftDropEventList?.drop_event_round?.filter(
            (item) => currentTime < item?.end_time || !item?.end_time
        )
        const isBeforeFirstRound = currentTime < formattedNftDropEventList?.drop_event_round?.[0]?.start_time

        if (notEndedRounds?.length > 0) {
            const doesLastRoundHaveEndTime = notEndedRounds[notEndedRounds?.length - 1]?.end_time

            if (isBeforeFirstRound) {
                notEndedRounds?.unshift(formattedNftDropEventList?.drop_event_round?.[0])
            }
            if (!doesLastRoundHaveEndTime) {
                notEndedRounds?.shift()
            }

            notEndedRounds?.forEach((val, i) => {
                let duration

                duration =
                    (val?.[
                        isBeforeFirstRound
                            ? i === 0
                                ? 'start_time'
                                : doesLastRoundHaveEndTime
                                  ? 'end_time'
                                  : 'start_time'
                            : doesLastRoundHaveEndTime
                              ? 'end_time'
                              : 'start_time'
                    ] -
                        currentTime) *
                    1000

                safeSetTimeout(() => {
                    setTriggerDropEventUpdate((prevTrigger) => !prevTrigger)
                }, duration)
            })
        }
    }

    useEffect(() => {
        updateEventList()
    }, [])

    useEffect(() => {
        if (formattedNftDropEventList?.drop_event_round?.length > 0) {
            onSetLiveDropEventRound()
        }
    }, [formattedNftDropEventList, nftDropWhitelistAddress, triggerDropEventUpdate])

    return (
        <>
            <div className='mobile:gap-[32px] flex w-full flex-col'>
                <div className='desktop:gap-[74px] tablet:gap-x-[16px] tablet:gap-y-[8px] mobile:gap-[32px]  tablet:pt-[20px] mobile:flex-col mobile:pt-0 relative flex w-full flex-row flex-nowrap justify-center gap-6 pt-[34px]'>
                    <div className='largeDesktop:max-w-[678px] mobile:w-full mobile:mt-[74px] mobile:pt-0 tablet:pt-0 tablet:max-w-[374px] relative z-20 aspect-square h-full w-full max-w-[528px] overflow-hidden rounded-2xl pt-[34px]'>
                        <ImageTransform
                            alt={'nft-drop-cover-name'}
                            className='object-cover'
                            fill
                            priority
                            quality={70}
                            sources={[
                                {
                                    media: '(max-width:374px)',
                                    width: 329,
                                    height: 329,
                                    src: formattedNftDropEventList?.image || ''
                                },
                                {
                                    media: '(max-width:528px)',
                                    width: 634,
                                    height: 634,
                                    src: formattedNftDropEventList?.image || ''
                                },
                                {
                                    media: '(min-width:678px)',
                                    width: 814,
                                    height: 814,
                                    src: formattedNftDropEventList?.image || ''
                                }
                            ]}
                            src={formattedNftDropEventList?.image || ''}
                            unoptimized={true}
                        />
                    </div>
                    <div className=' w-full'>
                        <MintRoundSection
                            collectionName={collectionName}
                            formattedNftDropEventList={formattedNftDropEventList}
                            isVerify={isVerify}
                            nftDropWhitelistAddress={nftDropWhitelistAddress}
                            setTriggerDropEventUpdate={setTriggerDropEventUpdate}
                            triggerDropEventUpdate={triggerDropEventUpdate}
                        />
                    </div>

                    <div
                        className='desktop:-my-10 tablet:-mx-6 mobile:w-[1000px] mobile:hidden absolute top-1/2 -mx-12 h-full max-h-[750px] w-screen max-w-[1920px] -translate-y-1/2 backdrop-blur-[60px]'
                        style={{
                            background: 'linear-gradient(179.38deg, #0C0E0C 11.28%, #1B2C27 54.78%, #0C0E0C 95.57%)'
                        }}
                    />
                </div>

                <div className='desktop:block mb-[64px] mt-[40px] hidden h-[1px] bg-[#FFFFFF1A]' />

                <div className='mobile:flex-col-reverse tablet:mt-10 mobile:gap-[32px] mobile:py-0 tablet:gap-[44.5px] tablet:py-0 mobile:items-center flex items-center justify-between gap-[142px]'>
                    <DescriptionSection
                        descriptions={[nftDropDescriptionItem?.description]}
                        title={nftDropDescriptionItem?.description_title}
                        width='max-w-[904px] w-full tablet:h-max'
                    />

                    {nftDropDescriptionItem?.image?.url && (
                        <div className='largeDesktop:max-w-[678px] relative aspect-square h-full w-full max-w-[528px] overflow-hidden rounded-2xl'>
                            <ImageTransform
                                alt={nftDropDescriptionItem?.image?.alt}
                                className='z-10 object-cover'
                                fill
                                height={821}
                                quality={70}
                                src={nftDropDescriptionItem?.image?.url}
                                unoptimized={true}
                                width={821}
                            />
                        </div>
                    )}
                </div>

                <div className='desktop:mt-16 tablet:mt-16 z-10'>
                    <CollectionDetail
                        socials={nftDropDescriptionItem?.social_link}
                        srcBg={nftDropDescriptionItem?.free_text_image}
                        wordings={{
                            title: nftDropDescriptionItem?.free_text_title,
                            description: nftDropDescriptionItem?.free_text_description
                        }}
                    />
                </div>

                <div className='desktop:mt-20 tablet:mt-16 z-10'>
                    <NFTShowcase images={nftDropDescriptionItem?.showcase_image} />
                </div>

                <div className='desktop:mt-[100px] desktop:mb-[205px] tablet:mt-16 tablet:mb-[160px] mobile:mb-[98px] relative z-10'>
                    <Description
                        descriptions={[nftDropDescriptionItem?.terms]}
                        title={nftDropDescriptionItem?.terms_title}
                        width='max-w-[1065px] w-full'
                    />
                </div>

                <div className='relative'>
                    <div
                        className='absolute bottom-0 left-1/2 z-0 h-[830px] w-[830px] -translate-x-1/2 transform rounded-full'
                        style={{
                            background:
                                'radial-gradient(50% 50% at 50% 50%, rgba(49, 49, 49, 0.6) 0%, rgba(12, 14, 12, 0.6) 100%)'
                        }}
                    ></div>
                </div>
            </div>
        </>
    )
}

export default React.memo(OverviewTab)

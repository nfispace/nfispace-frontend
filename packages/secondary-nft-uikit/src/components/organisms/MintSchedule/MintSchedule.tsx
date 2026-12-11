import dayjs from 'dayjs'
import { Fragment, useMemo } from 'react'

import { TFormattedNftDropServiceNftDropResponse } from '@marketplace/secondary-nft/src/services/secondary/types'
import { NftDropServiceWhitelistAddressData } from '@marketplace/secondary-nft/src/services/secondary/data-contracts'
import statNumber from '@marketplace/secondary-nft/src/utils/statNumber'

import { ILiveSign, LiveSign } from '../../atoms/LiveSign'
import { IDropStatusProps } from '../../molecules/DropStatus'

export interface IMintSchedule {
    wordings: {
        title: string
        mintPrice: string
        limitPerWallet: string
        publicSchedule: string
        ended: string
        eligible: string
        notEligible: string
    }
    dropEventRound: TFormattedNftDropServiceNftDropResponse['drop_event_round']
    nftDropWhitelistAddressItem: NftDropServiceWhitelistAddressData[]
    triggerMintSchedule?: boolean
    publicRoundRemaining: number
    isLoggedIn: boolean
    dropStatus: IDropStatusProps['dropStatus']
}

const ListSchedule = ({
    item,
    isShowLine,
    wordings,
    nftDropWhitelistAddressItem,
    isLoggedIn,
    dropStatus,
}: {
    item: TFormattedNftDropServiceNftDropResponse['drop_event_round'][0]
    isShowLine: boolean
    wordings: IMintSchedule['wordings']
    nftDropWhitelistAddressItem: IMintSchedule['nftDropWhitelistAddressItem']
    triggerMintSchedule?: IMintSchedule['triggerMintSchedule']
    publicRoundRemaining: number
    isLoggedIn: IMintSchedule['isLoggedIn']
    dropStatus: IDropStatusProps['dropStatus']
}) => {
    const currentTime = Date?.now() / 1000

    const matchedRound = nftDropWhitelistAddressItem?.find((val) => val?.round_id === item?.round_id)
    const isEligible = item?.is_public_round ? true : !!matchedRound

    // Note : date time
    let datetimeDisplay = [] as string[]
    // Note : condition choose sign
    let liveSignStatus: ILiveSign['type'] = 'default'
    if (currentTime && item?.start_time) {
        if (dropStatus === 'SOLD_OUT') {
            liveSignStatus = 'live-end'
        } else if (
            (currentTime >= item?.start_time && currentTime <= (item?.end_time || 0)) ||
            (!item?.end_time && currentTime > item?.start_time)
        ) {
            liveSignStatus = 'live-now'
        } else if (currentTime < item?.start_time) {
            liveSignStatus = 'default'
        } else if (currentTime > (item?.end_time || 0)) {
            liveSignStatus = 'live-end'
        }

        datetimeDisplay?.push(dayjs.unix(item?.start_time)?.format('DD MMMM YYYY hh:mm A'))
        if (item?.end_time && item?.has_end_time) {
            datetimeDisplay?.push(dayjs.unix(item?.end_time)?.format('DD MMMM YYYY hh:mm A'))
        }
    }

    const offsetFromUTC = useMemo(() => {
        return new Date().getTimezoneOffset() / 60
    }, [])

    return (
        <div className='flex flex-row justify-between gap-4'>
            <div className='flex w-full gap-4 mobile:gap-2 tablet:gap-2'>
                <div className='mt-1'>
                    <LiveSign type={liveSignStatus as ILiveSign['type']} />
                    {/* Note : vertical line */}
                    {isShowLine && <div className='my-[3px] ml-[5.5px] h-[calc(100%-15px)] w-[1px] rounded bg-[#515151]' />}
                </div>
                <div className='flex w-full flex-col gap-1'>
                    <div className='flex flex-row justify-between'>
                        {/* Note : Live sign and Name of schedule */}
                        <div className='typo-small-med text-colors-text-secondary desktop:typo-body3-med'>
                            {item?.is_public_round && !item?.round_name ? wordings?.publicSchedule : item?.round_name}
                        </div>
                        <p className='typo-body3-semi text-colors-text-disable mobile:typo-small-semi tablet:typo-small-semi'>
                            {liveSignStatus === 'live-end' ? (
                                `${wordings?.ended}`
                            ) : isLoggedIn ? (
                                isEligible ? (
                                    <span className='text-colors-text-brand'>{`${wordings?.eligible}`}</span>
                                ) : (
                                    `${wordings?.notEligible}`
                                )
                            ) : (
                                ``
                            )}
                        </p>
                    </div>
                    {/* Note : Date start and end */}
                    {/* Note : example , 29 December  2024 14:00 PM - 30 January  2025 14:00 PM GMT+7  */}
                    <div className='typo-small-reg text-colors-text-secondary desktop:typo-body3-reg'>
                        {datetimeDisplay?.join(' - ')} {`GMT${offsetFromUTC < 0 ? '+' : '-'}${Math.abs(offsetFromUTC)}`}
                    </div>

                    <div className='typo-small-reg flex items-center gap-2 text-colors-text-tertiary'>
                        <span>{`${wordings?.mintPrice}: ${statNumber(item?.minting_price?.price || 0)} ${
                            item?.minting_price?.symbol
                        }`}</span>
                        {item?.is_limit && (
                            <>
                                <div className='h-[14px] border-l border-colors-foreground-tertiary'></div>
                                <span>{`${wordings?.limitPerWallet}: ${item?.limit || 0}`}</span>
                            </>
                        )}
                    </div>

                    {isShowLine && <div className='my-[14px] w-full border-b border-[#FFFFFF0D]' />}
                </div>
            </div>
        </div>
    )
}

const MintSchedule = (props: IMintSchedule) => {
    const {
        wordings,
        dropEventRound,
        nftDropWhitelistAddressItem,
        triggerMintSchedule,
        publicRoundRemaining,
        isLoggedIn,
        dropStatus,
    } = props

    return (
        <div className='relative z-20 w-full max-w-[880px] overflow-hidden rounded-2xl p-6 mobile:p-4'>
            <div className='absolute left-0 top-0 h-full w-full bg-[#1B1C1B]/56 opacity-80 backdrop-blur-[65.6px]' />
            <div className='relative z-10'>
                <div className='typo-body1-med mb-3 text-[#858584] tablet:typo-body2-med'>{wordings?.title}</div>
                {dropEventRound?.map((value, index) => {
                    return (
                        <Fragment key={`list-schedule-${index}`}>
                            <ListSchedule
                                dropStatus={dropStatus}
                                isLoggedIn={isLoggedIn}
                                isShowLine={index < dropEventRound?.length - 1}
                                item={value}
                                nftDropWhitelistAddressItem={nftDropWhitelistAddressItem}
                                publicRoundRemaining={publicRoundRemaining}
                                triggerMintSchedule={triggerMintSchedule}
                                wordings={wordings}
                            />
                        </Fragment>
                    )
                })}
            </div>
        </div>
    )
}

export default MintSchedule

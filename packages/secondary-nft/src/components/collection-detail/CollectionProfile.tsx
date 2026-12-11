import dayjs from 'dayjs'
import { useSelector } from 'react-redux'

import { CopyIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/CopyIcon/CopyIcon'
import { EllipsisIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/EllipsisIcon/EllipsisIcon'
import { ShareIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ShareIcon/ShareIcon'
import { VerifyIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/VerifyIcon/VerifyIcon'
import DropStatus from '@marketplace/secondary-nft-uikit/src/components/molecules/DropStatus/DropStatus'
import ImageTransform from '@marketplace/secondary-nft-uikit/src/helpers/imageTransformation'

import { appSelectorNftDrop } from '@redux/slice/nft-drop/nftDropSlice'
import { hideText } from '@utils/hideText'

interface ICollectionProfile {
    name: string
    address: string
    createdOn: number
    collectionSrc: string
    collectionSrcType: 'IMAGE' | 'IDENTICON' | 'VIDEO'
    royaltyFee?: number
    isVerify?: boolean
    volume?: {
        value: string
        currency: string
    }
    floor?: {
        value: string
        currency: string
    }
    bestOffer?: {
        value: string
        currency: string
    }
    totalSupply?: number
    listing?: number
    ownerUnique?: number
    onClickShare: () => void
    onCopy: (address: string) => void
    hasOverview: boolean
    wordings: {
        address: string
        createdOn: string
        royaltyFee: string
        share: string
        volume: string
        floor: string
        bestOffer: string
        totalSupply: string
        listing: string
        ownerUnique: string
    }
    onClickAddress: () => void
    verifyIconSize: number
}

const IMAGE_QUALITY = 75

const CollectionProfile = (props: ICollectionProfile) => {
    const {
        name,
        address,
        isVerify,
        createdOn,
        collectionSrc,
        royaltyFee,
        volume,
        floor,
        bestOffer,
        totalSupply,
        listing,
        ownerUnique,
        onClickShare,
        onCopy,
        wordings,
        onClickAddress,
        verifyIconSize,
        hasOverview
    } = props

    const { dropStatus } = useSelector(appSelectorNftDrop)

    return (
        <div className='mobile:flex-col mobile:justify-start mobile:mb-6 mb-10 flex w-full items-start justify-between'>
            <div className='mobile:gap-2 tablet:gap-8 flex w-full items-stretch justify-start gap-6'>
                <div className='border-colors-border-secondary rounded-radius-2xl desktop:min-w-[148px] tablet:min-w-[108px] mobile:min-w-[86px] h-fit border-4'>
                    <div className='relative h-full w-full'>
                        <ImageTransform
                            alt={`collection ${name} img`}
                            className='tablet:max-w-[100px] mobile:max-w-[78px] !static aspect-square max-w-[140px] rounded-xl object-cover'
                            fetchPriority='high'
                            fill
                            quality={IMAGE_QUALITY}
                            sources={[
                                {
                                    media: '(max-width:599px)',
                                    width: 141,
                                    height: 141,
                                    src: collectionSrc
                                },
                                {
                                    media: '(max-width:1023px)',
                                    width: 150,
                                    height: 150,
                                    src: collectionSrc
                                },
                                {
                                    media: '(min-width:1024px)',
                                    width: 210,
                                    height: 210,
                                    src: collectionSrc
                                }
                            ]}
                            src={collectionSrc}
                            unoptimized={true}
                        />
                    </div>
                </div>

                <div className='relative flex w-full flex-col items-start justify-between'>
                    <button
                        aria-label={`share-${name}-collection-button`}
                        className='desktop:hidden absolute right-0 top-0 flex'
                        onClick={onClickShare}
                    >
                        <EllipsisIcon color='#7D7D7D' size={24} />
                    </button>
                    <div className='flex w-full flex-col items-start justify-start gap-2'>
                        <div className='flex w-full flex-wrap items-center gap-4'>
                            <h1 className='desktop:typo-h3-semi typo-body2-semi text-colors-text-primary inline-block max-w-[90%]'>
                                <span className='break-all'>{name}</span>

                                {isVerify && (
                                    <span className='mobile:ml-1 ml-2'>
                                        <VerifyIcon size={verifyIconSize} />
                                    </span>
                                )}
                            </h1>
                            {hasOverview && (
                                <DropStatus
                                    dropStatus={dropStatus}
                                    wordings={{
                                        mintingNow: 'Minting Now',
                                        mintEnded: 'Mint Ended',
                                        upcoming: 'Minting Soon'
                                    }}
                                />
                            )}
                        </div>
                        <div className='mobile:flex-wrap flex items-center justify-start gap-4'>
                            <div className='mobile:w-full flex items-center justify-start gap-1'>
                                <p className='typo-body3-reg text-colors-text-secondary mobile:typo-small-reg flex items-center justify-start gap-1'>
                                    {wordings?.address}
                                    <span
                                        className='typo-body3-med text-colors-text-brand mobile:typo-small-med flex cursor-pointer items-center justify-start gap-1'
                                        onClick={onClickAddress}
                                    >
                                        {hideText(address)}
                                    </span>
                                </p>
                                <button aria-label={`copy-wallet-address-button`} onClick={() => onCopy(address)}>
                                    <CopyIcon color='var(--colors-foreground-secondary)' size={12} />
                                </button>
                            </div>
                            <p className='typo-body3-reg text-colors-text-secondary mobile:typo-small-reg flex items-center justify-start gap-1'>
                                {wordings?.createdOn}
                                <span className='typo-body3-med text-colors-text-primary mobile:typo-small-med flex items-center justify-start gap-1'>
                                    {dayjs(createdOn)?.format('MMM YYYY')}
                                </span>
                            </p>
                            <p className='typo-body3-reg text-colors-text-secondary mobile:typo-small-reg flex items-center justify-start gap-1'>
                                {wordings?.royaltyFee}
                                <span className='typo-body3-med text-colors-text-primary mobile:typo-small-med flex items-center justify-start gap-1'>
                                    {royaltyFee || 0}%
                                </span>
                            </p>
                        </div>
                    </div>
                    <div className='w-full'>
                        {/* Desktop or Tablet View */}
                        <div className='mobile:hidden no-scrollbar flex w-full overflow-y-scroll'>
                            <div className='desktop:gap-4 tablet:gap-1 flex w-full items-center'>
                                <div className='desktop:max-w-[96px] flex w-full flex-col items-start justify-start gap-1'>
                                    <p className='typo-body3-reg tablet:typo-small-reg text-colors-text-secondary text-nowrap'>
                                        {wordings?.volume}
                                    </p>
                                    <p className='tablet:typo-small-semi typo-body2-semi text-colors-text-primary flex items-center justify-start gap-1'>
                                        {volume.value ? (
                                            <>
                                                {volume?.value} <span>{volume?.currency}</span>
                                            </>
                                        ) : (
                                            '-'
                                        )}
                                    </p>
                                </div>
                                <div className='border-colors-border-primary my-[10px] h-10 border-r-[1px]'></div>
                                <div className='desktop:max-w-[96px] flex w-full flex-col items-start justify-start gap-1'>
                                    <p className='typo-body3-reg tablet:typo-small-reg text-colors-text-secondary text-nowrap'>
                                        {wordings?.floor}
                                    </p>
                                    <p className='tablet:typo-small-semi typo-body2-semi text-colors-text-primary flex items-center justify-start gap-1'>
                                        {parseFloat(floor.value) > 0 ? (
                                            <>
                                                {floor?.value} <span>{floor?.currency}</span>
                                            </>
                                        ) : (
                                            '-'
                                        )}
                                    </p>
                                </div>
                                <div className='border-colors-border-primary my-[10px] h-10 border-r-[1px]'></div>
                                <div className='desktop:max-w-[96px] flex w-full flex-col items-start justify-start gap-1'>
                                    <p className='typo-body3-reg tablet:typo-small-reg text-colors-text-secondary text-nowrap'>
                                        {wordings?.bestOffer}
                                    </p>
                                    <p className='tablet:typo-small-semi typo-body2-semi text-colors-text-primary flex items-center justify-start gap-1'>
                                        {bestOffer.value ? (
                                            <>
                                                {bestOffer?.value} <span>{bestOffer?.currency}</span>
                                            </>
                                        ) : (
                                            '-'
                                        )}
                                    </p>
                                </div>
                                <div className='border-colors-border-primary my-[10px] h-10 border-r-[1px]'></div>
                                <div className='desktop:max-w-[96px] flex w-full flex-col items-start justify-start gap-1'>
                                    <p className='typo-body3-reg tablet:typo-small-reg text-colors-text-secondary text-nowrap'>
                                        {wordings?.totalSupply}
                                    </p>
                                    <p className='tablet:typo-small-semi typo-body2-semi text-colors-text-primary flex items-center justify-start gap-1'>
                                        {totalSupply ? totalSupply : '-'}
                                    </p>
                                </div>
                                <div className='border-colors-border-primary my-[10px] h-10 border-r-[1px]'></div>
                                <div className='desktop:max-w-[96px] flex w-full flex-col items-start justify-start gap-1'>
                                    <p className='typo-body3-reg tablet:typo-small-reg text-colors-text-secondary text-nowrap'>
                                        {wordings?.listing}
                                    </p>
                                    <p className='tablet:typo-small-semi typo-body2-semi text-colors-text-primary flex items-center justify-start gap-1'>
                                        {listing ? listing : '-'}
                                    </p>
                                </div>
                                <div className='border-colors-border-primary my-[10px] h-10 border-r-[1px]'></div>
                                <div className='desktop:max-w-[96px] flex w-full flex-col items-start justify-start gap-1'>
                                    <p className='typo-body3-reg tablet:typo-small-reg text-colors-text-secondary text-nowrap'>
                                        {wordings?.ownerUnique}
                                    </p>
                                    <p className='tablet:typo-small-semi typo-body2-semi text-colors-text-primary flex items-center justify-start gap-1'>
                                        {ownerUnique ? ownerUnique : '-'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile View */}
            <div className='mobile:block no-scrollbar hidden w-full overflow-y-scroll'>
                <div className='flex w-full items-center justify-start gap-3'>
                    <div className='flex min-w-[72px] flex-col items-start justify-start gap-1'>
                        <p className='typo-small-reg text-colors-text-secondary text-nowrap'>{wordings?.volume}</p>
                        <p className='typo-small-semi text-colors-text-primary flex items-center justify-start gap-1'>
                            {volume ? (
                                <>
                                    {volume?.value} <span>{volume?.currency}</span>
                                </>
                            ) : (
                                '-'
                            )}
                        </p>
                    </div>
                    <div className='border-colors-border-primary my-[10px] h-10 border-r-[1px]'></div>
                    <div className='flex min-w-[72px] flex-col items-start justify-start gap-1'>
                        <p className='typo-small-reg text-colors-text-secondary text-nowrap'>{wordings?.floor}</p>
                        <p className='typo-small-semi text-colors-text-primary flex items-center justify-start gap-1'>
                            {floor ? (
                                <>
                                    {floor?.value} <span>{floor?.currency}</span>
                                </>
                            ) : (
                                '-'
                            )}
                        </p>
                    </div>
                    <div className='border-colors-border-primary my-[10px] h-10 border-r-[1px]'></div>
                    <div className='flex min-w-[72px] flex-col items-start justify-start gap-1'>
                        <p className='typo-small-reg text-colors-text-secondary text-nowrap'>{wordings?.bestOffer}</p>
                        <p className='typo-small-semi text-colors-text-primary flex items-center justify-start gap-1'>
                            {bestOffer ? (
                                <>
                                    {bestOffer?.value} <span>{bestOffer?.currency}</span>
                                </>
                            ) : (
                                '-'
                            )}
                        </p>
                    </div>
                    <div className='border-colors-border-primary my-[10px] h-10 border-r-[1px]'></div>
                    <div className='flex min-w-[72px] flex-col items-start justify-start gap-1'>
                        <p className='typo-small-reg text-colors-text-secondary text-nowrap'>{wordings?.totalSupply}</p>
                        <p className='typo-small-semi text-colors-text-primary flex items-center justify-start gap-1'>
                            {totalSupply ?? '-'}
                        </p>
                    </div>
                    <div className='border-colors-border-primary my-[10px] h-10 border-r-[1px]'></div>
                    <div className='flex min-w-[72px] flex-col items-start justify-start gap-1'>
                        <p className='typo-small-reg text-colors-text-secondary text-nowrap'>{wordings?.listing}</p>
                        <p className='typo-small-semi text-colors-text-primary flex items-center justify-start gap-1'>
                            {listing ?? '-'}
                        </p>
                    </div>
                    <div className='border-colors-border-primary my-[10px] h-10 border-r-[1px]'></div>
                    <div className='flex min-w-[72px] flex-col items-start justify-start gap-1'>
                        <p className='typo-small-reg text-colors-text-secondary text-nowrap'>{wordings?.ownerUnique}</p>
                        <p className='typo-small-semi text-colors-text-primary flex items-center justify-start gap-1'>
                            {ownerUnique ?? '-'}
                        </p>
                    </div>
                </div>
            </div>

            <button
                aria-label={`share-${name}-collection-button`}
                className='desktop:block bg-colors-background-secondary border-colors-border-primary hidden rounded-full border px-4 py-3'
                onClick={onClickShare}
            >
                <div className='flex items-center justify-center gap-1'>
                    <ShareIcon color='var(--colors-component-buttons-secondary-foreground)' size={16} />
                    <p className='typo-small-semi text-colors-text-primary'>{wordings?.share}</p>
                </div>
            </button>
        </div>
    )
}

export default CollectionProfile

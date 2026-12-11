import Link from 'next/link'

import statNumber from '@marketplace/secondary-nft/src/utils/statNumber'

import ImageCDN from '../../../helpers/imageCDNWithMedia'
export interface IExplorerCollectionCardProps {
    background: string
    cover: string
    name: string
    volume: number
    floorPrice: number
    wordings: {
        volume: string
        floorPrice: string
        volumeCurrency: string
        floorPriceCurrency: string
    }
    link: string
}

const ExplorerCollectionCard = (props: IExplorerCollectionCardProps) => {
    const { background, cover, name, volume, floorPrice, wordings, link } = props

    return (
        <Link aria-label={`explore-collection-${name}`} href={link}>
            <div
                className='relative aspect-square h-auto w-full max-w-[500px] cursor-pointer flex-col overflow-hidden rounded-lg border-[0.5px] border-colors-border-secondary tablet:aspect-[352/274] desktop:aspect-[324/254]'
            >
                <div className='absolute h-full w-full'>
                    <ImageCDN
                        alt={`explore-collection-card-cover-${name}`}
                        className='object-cover'
                        fill
                        priority
                        sources={[
                            { media: '(max-width:599px)', width: 274, height: 274, quality: 80, src: background },
                            { media: '(max-width:1023px)', width: 220, height: 173, quality: 80, src: background },
                            { media: '(min-width:1024px)', width: 352, height: 275, quality: 80, src: background },
                        ]}
                        src={background}
                    />
                </div>
                <div className='absolute flex h-full w-full flex-col items-center justify-center gap-6 bg-gradient-to-b from-[rgba(0,0,0,0)] from-[0%] to-[rgba(0,0,0,1)] to-[100%] px-[16px] pb-[14px] pt-[24px] mobile:gap-[14px] tablet:px-spacing-2xl tablet:py-spacing-5xl desktop:px-spacing-2xl desktop:py-spacing-5xl'>
                    <div className='flex w-full flex-col items-center gap-spacing-md'>
                        <div className='relative aspect-square overflow-hidden rounded-radius-sm border-[2px]  shadow-[0_1px_4px_0px_rgba(0,0,0,0.04)]  mobile:w-[30%] mobile:max-w-[80px] tablet:w-[28.4%] tablet:max-w-[100px] desktop:w-[28.4%] desktop:max-w-[80px]'>
                            <ImageCDN
                                alt={`explore-collection-card-avatar-${name}`}
                                className='object-cover '
                                fill
                                priority
                                src={cover}
                            />
                        </div>
                        <div className='typo-body2-semi max-w-[100%] truncate text-center text-colors-text-on-brand'>
                            {name}
                        </div>
                    </div>
                    <div className='flex w-full flex-row items-center gap-2 tablet:p-2 desktop:p-1'>
                        <div className='flex w-full flex-col items-center rounded-radius-xs'>
                            <div className='typo-small-reg text-nowrap text-colors-text-on-brand'>{wordings?.volume}</div>
                            <div className='typo-small-med text-nowrap text-colors-text-on-brand'>
                                {statNumber(volume)} {wordings.volumeCurrency}
                            </div>
                        </div>
                        <div className='h-6 border-r border-r-[#B9B9B7]'></div>
                        <div className='flex w-full flex-col items-center rounded-radius-xs'>
                            <div className='typo-small-reg text-nowrap text-colors-text-on-brand'>{wordings?.floorPrice}</div>
                            <div className='typo-small-med text-nowrap text-colors-text-on-brand'>
                                {floorPrice > 0 ? `${statNumber(floorPrice)} ${wordings.floorPriceCurrency}` : '-'}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default ExplorerCollectionCard

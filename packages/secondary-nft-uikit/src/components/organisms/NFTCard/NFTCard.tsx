import camelCase from 'lodash/camelCase'
import Link from 'next/link'
import { useRef, useState } from 'react'

import useScreenSizeTailwind, { ScreenSize } from '@marketplace/secondary-nft/src/hooks/useScreenSizeTailwind'
import statNumber from '@marketplace/secondary-nft/src/utils/statNumber'

import ImageTransform from '../../../helpers/imageTransformation'
import { VerifyIcon } from '../../atoms/Icons/VerifyIcon'
import TooltipGlobal, { ITooltipPosition } from '../../atoms/TooltipGlobal/TooltipGlobal'
import { ITagCardType, TagCard } from '../../molecules/TagCard'

export interface IRarityBorder {
    rarity:
        | 'normal'
        | 'rare'
        | 'super_rare'
        | 'super_special_rare'
        | 'ultra_rare'
        | 'ultra_super_rare'
        | 'super-rare'
        | 'super-special-rare'
        | 'ultra-rare'
        | 'ultra-super-rare'
        | 'Normal'
        | 'Common'
        | 'NORMAL'
        | 'COMMON'
        | 'Rare'
        | 'RARE'
        | 'SuperRare'
        | 'Super Rare'
        | 'SUPER_RARE'
        | 'Super Special Rare'
        | 'SUPER_SPECIAL_RARE'
        | 'Ultra Rare'
        | 'Epic'
        | 'ULTRA_RARE'
        | 'EPIC'
        | 'Unique'
        | 'Ultra Special Rare'
        | 'Ultra Super Rare'
        | 'Legendary'
        | 'Relic'
        | 'Ultra Special Super Rare'
        | 'UNIQUE'
        | 'ULTRA_SPECIAL_RARE'
        | 'ULTRA_SUPER_RARE'
        | 'LEGENDARY'
        | 'RELIC'
        | 'ULTRA_SPECIAL_SUPER_RARE'
}

export enum CurrencyType {
    WETH = 'WETH',
    USDC = 'USDC',
    USDT = 'USDT',
}

export interface INFTCardProps {
    options?: React.JSX.Element[]
    wordings: {
        label: string
        price: string
        lastSales: string
        tooltip?: string
    }

    detail: {
        totalSupply?: number
        tokenNo: string
        nftId: string
        image: string
        name: string
        listing: boolean
        isVerify: boolean

        price?: {
            price: number | string
            currency: CurrencyType
            total: number | string
            lastSale?: number | string
            lastSaleCurrency?: CurrencyType
        }
        rarity: IRarityBorder['rarity']
        listId: string
        nftType: '721' | '1155'
        listRemain: number
        marketVersion?: string
    }
    isSelected?: boolean
    menuButtonIcon?: JSX.Element
    onClick?: () => void
    onClickMenu?: () => void
    disableHoveredLabel?: boolean

    dataTestID?: {
        primaryButton: string
        optionButton: string
        tooltipContainer: string
    }
}

const IMAGE_QUALITY = 75

export const NFTCard = (props: INFTCardProps) => {
    const { options, wordings, onClick, onClickMenu, menuButtonIcon, detail, disableHoveredLabel, dataTestID, isSelected } = props
    const screen = useScreenSizeTailwind()
    const [isOpenMenu, setOpenMenu] = useState(false)
    const [isHoverCard, setHoverCard] = useState(false)
    const [isPressedCard, setPressedCard] = useState(false)
    let isRightBtn = isHoverCard || typeof onClickMenu === 'function' ? true : false
    const imageWrapper = useRef<HTMLDivElement>(null)

    const RenderBorder = () => {
        switch (camelCase(detail?.rarity).toLocaleLowerCase()) {
            case 'rare':
                return <div className='gradient-rarity-r h-[2px] w-full'></div>
            case 'superrare':
                return <div className='gradient-rarity-sr h-[2px] w-full'></div>
            case 'superspecialrare':
                return <div className='gradient-rarity-ssr h-[2px] w-full'></div>
            case 'ultrarare':
            case 'epic':
                return <div className='gradient-rarity-ur h-[2px] w-full'></div>
            case 'ultrasuperrare':
            case 'ultraspecialrare':
            case 'ultraspecialsuperrare':
                return <div className='gradient-rarity-usr h-[2px] w-full'></div>
            default:
                return <div className='gradient-rarity-n h-[2px] w-full'></div>
        }
    }

    const price = detail?.price?.price || 0
    const lastSale = detail?.price?.lastSale || 0

    return (
        <div
            className={`relative flex flex-col-reverse items-start justify-start overflow-hidden rounded-[10px] bg-colors-background-secondary bg-clip-border `}
            onMouseDown={() => {
                !disableHoveredLabel && setHoverCard(true)
                setPressedCard(true)
            }}
            onMouseEnter={() => {
                !disableHoveredLabel && setHoverCard(true)
                if (imageWrapper?.current) {
                    imageWrapper.current.className = `relative aspect-square h-full w-full transition-transform duration-200 ease-in-out scale-110`
                }
            }}
            onMouseLeave={() => {
                setHoverCard(false)
                setOpenMenu(false)
                if (imageWrapper?.current) {
                    imageWrapper.current.className = `relative aspect-square h-full w-full`
                }
            }}
            onMouseUp={() => {
                setPressedCard(false)
            }}
        >
            <div
                className={`pointer-events-none absolute inset-0 z-20 rounded-[10px] border-2 opacity-0 transition-all ${
                    isSelected && ' border-colors-border-brand-solid opacity-100'
                }`}
            />
            <div
                className={`${
                    isHoverCard && 'top-[-40px] desktop:top-[-44px]'
                } relative z-10 flex w-full flex-col items-start justify-start bg-colors-background-secondary`}
            >
                <div className={`w-full rounded-b-[0px]`}>
                    <RenderBorder />
                    <Link aria-label={`nft-card-${detail?.name}`} className='h-full w-full' href={`/nft/` + detail?.nftId || '#'}>
                        <div className='flex cursor-pointer flex-col items-start justify-start gap-1 p-2 desktop:px-3 desktop:pb-3 desktop:pt-3'>
                            <div className='flex w-full flex-row items-center gap-1'>
                                <p className='typo-small-med max-w-[100%] items-center justify-center truncate text-colors-text-primary desktop:typo-body2-med'>
                                    {detail?.name}
                                </p>
                                {detail?.isVerify && <VerifyIcon size={screen === ScreenSize.Desktop ? 14 : 12} />}
                            </div>

                            <div className='grid w-full grid-cols-2 items-start justify-start'>
                                <div className='w-full'>
                                    <p className='typo-small-reg text-colors-text-secondary'>{wordings?.price}</p>
                                    <p className='typo-small-med text-colors-text-primary desktop:typo-body2-med'>
                                        {detail?.price?.price && detail?.price?.price !== 0
                                            ? `${typeof price === 'string' ? price : statNumber(price)} ${
                                                  detail?.price?.currency
                                              }`
                                            : '-'}
                                    </p>
                                </div>
                                <div className='w-full'>
                                    <p className='typo-small-reg text-colors-text-secondary'>{wordings?.lastSales}</p>
                                    <p className='typo-small-med text-colors-text-primary desktop:typo-body2-med'>
                                        {detail?.price?.lastSale
                                            ? `${typeof lastSale === 'string' ? lastSale : statNumber(lastSale)} ${
                                                  detail?.price?.lastSaleCurrency
                                              }`
                                            : '-'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Link>
                    <div
                        className={`${
                            isHoverCard ? 'h-[40px] desktop:h-[44px]' : 'max-h-0 overflow-hidden'
                        } typo-body2-semi mobile:typo-body3-semi ${
                            isPressedCard ? '' : 'bg-brand-green-600'
                        } absolute bottom-[-40px] flex w-full items-center justify-start transition-all ease-in-out mobile:typo-body3-semi desktop:typo-body2-semi desktop:bottom-[-44px]`}
                    >
                        <div
                            className={`${
                                isRightBtn ? 'rounded-bl-[10px]' : 'rounded-b-[10px]'
                            } flex h-full w-full cursor-pointer items-center justify-center text-colors-text-on-brand`}
                            data-testid={dataTestID?.primaryButton}
                            onClick={onClick}
                        >
                            {wordings?.label && isHoverCard && wordings?.label}
                        </div>
                        {(isRightBtn || true) && menuButtonIcon && (
                            <TooltipGlobal
                                content={wordings?.tooltip ? wordings?.tooltip : ''}
                                dataTestID={{ container: dataTestID?.tooltipContainer || '' }}
                                position={ITooltipPosition.TOP}
                            >
                                <button
                                    className={`border-colors-text-on-band flex h-[40px] w-[48px] cursor-pointer items-center justify-center rounded-br-[10px] border-l px-2 py-2 desktop:h-[44px] ${
                                        wordings?.tooltip ? `opacity-50` : ``
                                    }`}
                                    data-testid={dataTestID?.optionButton}
                                    onClick={() => {
                                        onClickMenu?.()
                                        setOpenMenu(!isOpenMenu)
                                    }}
                                >
                                    {menuButtonIcon}
                                </button>
                            </TooltipGlobal>
                        )}
                    </div>
                </div>
                {options ? (
                    <div
                        className={`${
                            isOpenMenu && isHoverCard ? 'z-10 opacity-100' : 'pointer-events-none opacity-0'
                        } absolute bottom-[10px] right-0 flex w-full flex-col rounded-[10px] border border-colors-border-secondary bg-colors-background-tertiary py-spacing-xs shadow-shadow-sm transition-all duration-300 ease-out desktop:bottom-[10px]`}
                    >
                        {options.map((element: React.JSX.Element) => {
                            return element
                        })}
                    </div>
                ) : (
                    ''
                )}
            </div>
            <div
                className={`relative z-0 h-full w-full
                rounded-[9px] bg-colors-background-secondary`}
            >
                <Link aria-label={`nft-card-${detail?.name}`} className='h-full w-full' href={`/nft/` + detail?.nftId || '#'}>
                    <div
                        className={`${
                            isHoverCard ? 'bottom-[52px]' : 'bottom-3 '
                        } z-1 absolute flex h-6 w-full cursor-pointer justify-between px-2`}
                    >
                        <div className='flex w-full items-center justify-between'>
                            <TagCard text={detail?.tokenNo} type={ITagCardType.EDITION} />
                            <TagCard text={detail?.totalSupply} type={ITagCardType.SUPPLY} />
                        </div>
                    </div>
                </Link>
                <Link aria-label={`nft-card-${detail?.name}`} className='h-full w-full' href={`/nft/` + detail?.nftId || '#'}>
                    <div className={`relative aspect-square h-full w-full cursor-pointer overflow-hidden`}>
                        <div className='relative aspect-square h-full w-full' ref={imageWrapper}>
                            <ImageTransform
                                alt={`nft-card-${detail?.name?.toLowerCase()?.split(' ')?.join(' ')}`}
                                className='aspect-square h-full w-full object-cover'
                                height={360}
                                quality={IMAGE_QUALITY}
                                src={detail?.image}
                                width={360}
                            />
                        </div>
                    </div>
                </Link>
            </div>
        </div>
    )
}

export default NFTCard

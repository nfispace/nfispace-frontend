import Link from 'next/link'
import { useEffect, useState } from 'react'

import ImageCDN from '../../../helpers/imageCDNWithMedia'
import { TrashCanCartIcon } from '../../atoms/Icons/TrashCanCartIcon'
import { CurrencyType } from '../../organisms/NFTCard'

export interface ICartsItemProps {
    listingId: string
    name: string
    collectionName: string
    src: string
    href?: string
    nftPrice: {
        currency: CurrencyType
        price: number
    }
    tokenId: string
    collectionAddress: string
    onRemoveItem?: ({
        contractAddress,
        tokenId,
        listingId,
    }: {
        contractAddress: string
        tokenId: string
        listingId: string
    }) => void
    dataTestID?: {
        container: string
        image: string
    }
    nftId: string
}
const CartItem = (props: ICartsItemProps) => {
    const { listingId, name, collectionName, src, nftPrice, href, onRemoveItem, collectionAddress, tokenId, dataTestID } = props
    const [removeClass, setRemoveClass] = useState('opacity-0')

    useEffect(() => {
        setTimeout(() => {
            setRemoveClass('opacity-100')
        }, 300)
    }, [])

    return (
        <div
            className={`relative flex w-full items-center justify-between gap-spacing-md rounded-radius-md px-spacing-md pb-spacing-lg pt-spacing-md transition duration-300 ${
                removeClass ?? ''
            } ease-in-out`}
            data-testid={dataTestID?.container}
        >
            <Link
                className='relative flex aspect-square min-h-[80px] min-w-[80px] cursor-pointer rounded-radius-md'
                href={href || ''}
            >
                <ImageCDN
                    alt={name?.split(' ')?.join('-')}
                    className={`aspect-square w-full rounded-lg object-cover`}
                    dataTestID={{
                        image: dataTestID?.image || '',
                    }}
                    fill
                    height={120}
                    quality={80}
                    src={src}
                    width={120}
                />
            </Link>
            <div className='flex h-full w-full flex-col items-start justify-between'>
                <div aria-label={`cart-item-` + name} className='flex w-full flex-col items-start justify-start'>
                    <Link className='typo-body3-semi cursor-pointer text-colors-text-primary' href={href || ''}>
                        {name}
                    </Link>
                    <p className='typo-small-reg text-[#7D7D7D]'>{collectionName}</p>
                </div>
                <div className='flex w-full items-center justify-between'>
                    <div className='flex flex-col items-start justify-start'>
                        <p className='typo-body3-med text-colors-text-primary'>
                            {nftPrice?.price?.toLocaleString() ?? '-'} {nftPrice?.currency ?? ''}
                        </p>
                    </div>
                </div>
            </div>
            <button
                className='flex h-full w-12 cursor-pointer items-center justify-center p-2.5'
                onClick={() =>
                    onRemoveItem?.({
                        listingId,
                        contractAddress: collectionAddress,
                        tokenId,
                    })
                }
            >
                <TrashCanCartIcon color='#C8C8C8' size={16} />
            </button>
        </div>
    )
}

export default CartItem

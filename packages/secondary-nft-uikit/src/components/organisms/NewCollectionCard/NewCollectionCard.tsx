import Link from 'next/link'

import statNumber from '@marketplace/secondary-nft/src/utils/statNumber'

import ImageTransform from '../../../helpers/imageTransformation'
import { VerifyIcon } from '../../atoms/Icons/VerifyIcon/VerifyIcon'
export interface INewCollectionCardProps {
    wordings: {
        collectionName: string
        supply: string
        floorPrice: string
        unit: string
    }
    isVerify?: boolean
    supply: number | string
    floorPrice: number | string
    imageSrc: string
    key: string
    link?: string
    floorCurrency: string
}

export const NewCollectionCard = (props: INewCollectionCardProps) => {
    const { wordings, supply, floorPrice, imageSrc, key, link, floorCurrency, isVerify = false } = props
    return (
        <Link aria-label={`new-collection-` + wordings.collectionName} href={link || '#'}>
            <div className='overflow-hidden rounded-[10px]'>
                <div
                    className={`relative flex aspect-square w-full items-end rounded-[10px] border border-colors-border-primary p-spacing-xl mobile:p-spacing-md`}
                    key={key}
                >
                    <div className='absolute left-0 top-0 z-20 h-full w-full overflow-hidden rounded-[10px] transition-transform duration-300 ease-in-out after:absolute after:h-full after:w-full after:bg-gradient-to-b after:from-[rgba(0,0,0,0)] after:to-[#000000] hover:scale-110 focus:scale-110'>
                        <ImageTransform
                            alt={'new collection' + wordings.collectionName}
                            fill
                            quality={85}
                            sizes='600px'
                            src={imageSrc}
                            style={{ objectFit: 'cover' }}
                            width={600}
                        />
                    </div>

                    <div className='z-20 flex h-max w-full flex-col'>
                        <div className='relative flex w-fit max-w-full items-center gap-1'>
                            <div
                                className={`typo-h3-med w-full truncate text-colors-text-on-brand mobile:typo-body2-med ${
                                    isVerify ? 'max-w-[calc(100%-20px)]' : ''
                                }`}
                            >
                                {wordings.collectionName}
                            </div>
                            {isVerify && (
                                <span className='ml-2 mobile:ml-1'>
                                    <VerifyIcon size={16} />
                                </span>
                            )}
                        </div>
                        <div className='flex h-max w-full justify-between'>
                            <div className='flex flex-col'>
                                <div className='typo-body3-med text-colors-text-tertiary mobile:typo-small-reg'>
                                    {wordings.supply}
                                </div>
                                <div className='typo-body2-reg text-colors-text-tertiary mobile:typo-body3-reg'>
                                    {supply !== 0 && supply !== '0' ? supply : '-'}
                                </div>
                            </div>
                            <div className='flex flex-col'>
                                <div className='typo-body3-med text-colors-text-tertiary mobile:typo-small-reg'>
                                    {wordings.floorPrice}
                                </div>
                                <div className='typo-body3-med text-colors-text-tertiary mobile:typo-small-reg'>
                                    {`${
                                        parseFloat(floorPrice.toString()) > 0
                                            ? `${statNumber(parseFloat(floorPrice.toString()))} ${
                                                  floorCurrency ? floorCurrency : ''
                                              }`
                                            : '-'
                                    } `}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    )
}

export default NewCollectionCard

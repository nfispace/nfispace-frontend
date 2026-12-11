import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import ReactPlayer from 'react-player'

import ImageCDN from '@marketplace/secondary-nft-uikit/src/helpers/imageCDN'

const MediaOverlayPopup = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/organisms/MediaOverlayPopup/MediaOverlayPopup')
)

import type { INftDescription } from './Description'
import type { IDetailData } from './Detail'

const Description = dynamic(() => import('./Description'))
const Detail = dynamic(() => import('./Detail'))
const Properties = dynamic(() => import('./Properties'))
interface IMetaData {
    image: string
    imageType?: 'IMAGE' | 'VIDEO'
    description: INftDescription
    properties: IDetailData[]
    details: IDetailData[]
    detailIpfs: string
    storeContractAddress: string
    detailPrivilege: string
}
const MetaData = (props: IMetaData) => {
    const { image, description, properties, details, detailIpfs, imageType, storeContractAddress, detailPrivilege } = props
    const [showMedia, setShowMedia] = useState(false)

    const [isClient, setIsClient] = useState(false)
    useEffect(() => {
        setIsClient(true)
    }, [])

    return (
        <>
            <div
                className='desktop:hidden relative flex w-full items-center justify-center py-4 hover:cursor-pointer'
                onClick={() => setShowMedia(true)}
            >
                <>
                    {image && imageType === 'VIDEO' ? (
                        <div className='rounded-radius-md w-full overflow-hidden'>
                            {isClient && (
                                <ReactPlayer height={'auto'} key='cover-video-render' muted playing url={image} width={'100%'} />
                            )}
                        </div>
                    ) : (
                        <ImageCDN
                            alt={`${description?.title}-nft-cover`}
                            className={`rounded-radius-md tablet:max-w-[704px] mobile:max-w-[398px] aspect-square w-full border border-black border-opacity-[0.08] object-cover`}
                            height={700}
                            key='cover-image-render'
                            priority
                            quality={70}
                            sizes='(max-width: 320px) 328px, (max-width: 375px) 343px, (max-width: 425px) 393px, (max-width: 768px) 446px, (max-width: 1024px) 254px, (max-width: 1440px) 340px, 446px'
                            src={image}
                            width={700}
                        />
                    )}
                </>
            </div>

            <div className='desktop:block bg-colors-component-buttons-secondary-foreground-hover px-spacing-3xl py-spacing-5xl hidden rounded-2xl shadow-sm'>
                <div className=''>
                    <div className='px-[15px]'>
                        <div className='relative hover:cursor-pointer' onClick={() => setShowMedia(true)}>
                            <>
                                {image && imageType === 'VIDEO' ? (
                                    <>
                                        {isClient && (
                                            <div className='rounded-radius-md w-full overflow-hidden'>
                                                <ReactPlayer
                                                    height={'auto'}
                                                    key='cover-video-render'
                                                    muted
                                                    playing
                                                    url={image}
                                                    width={'100%'}
                                                />
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <ImageCDN
                                            alt={`${description?.title}-nft-cover`}
                                            className={`rounded-radius-md aspect-square w-full border border-black border-opacity-[0.08] object-cover`}
                                            height={702}
                                            key='cover-image-render'
                                            priority
                                            quality={70}
                                            sizes='702px'
                                            src={image}
                                            width={702}
                                        />
                                    </>
                                )}
                            </>
                        </div>
                    </div>

                    <Description description={description?.description} title={description?.title} />
                </div>

                <div className='border-b-colors-border-primary border-b py-6'>
                    <Properties items={properties} />
                </div>
                <div className='pt-6'>
                    <Detail
                        ipfs={detailIpfs}
                        items={details}
                        privilege={detailPrivilege}
                        storeContractAddress={storeContractAddress}
                    />
                </div>
            </div>

            <MediaOverlayPopup
                alt='DefaultMediaOverlayPopup'
                onClose={() => {
                    setShowMedia(false)
                }}
                src={image}
                srcType={imageType}
                visible={showMedia}
            />
        </>
    )
}

export default MetaData

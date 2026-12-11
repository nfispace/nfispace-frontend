import Image, { ImageProps } from 'next/image'
import { useEffect, useState } from 'react'

import { CDN_ENDPOINT } from '@marketplace/secondary-nft/src/constants/api'

import ImageSkeleton from '../components/molecules/ImageSkeleton/ImageSkeleton'

interface ImageCDNProps extends ImageProps {
    className?: string
    sizes?: string
    sources?: {
        media: string
        src: string
        width: number
        height: number
        quality: number
    }[]
    skeletonClassName?: string
    dataTestID?: {
        image: string
    }
}

const ImageCDN = ({
    src,
    alt,
    width = 1000,
    height = 1000,
    fill,
    className,
    sizes,
    priority = true,
    quality = 50,
    style,
    sources,
    fetchPriority = undefined,
    skeletonClassName,
    dataTestID,
}: ImageCDNProps) => {
    const sourceCDNValue = `${CDN_ENDPOINT}/image/width=${width}${
        height ? `,height=${height}` : ''
    },format=webp,quality=${quality}/${src}`

    const [sourceCDN, setSourceCDN] = useState<string>(sourceCDNValue)
    const [loading, setIsLoading] = useState(false)
    const [isError, setIsError] = useState(false)

    useEffect(() => {
        if (src && width && height && quality) {
            const sourceCDNValue = `${CDN_ENDPOINT}/image/width=${width}${
                height ? `,height=${height}` : ''
            },format=webp,quality=${quality}/${src}`
            setSourceCDN(sourceCDNValue)
        }
    }, [src])

    return (
        <>
            {loading && (
                <div className='absolute z-[5] h-full w-full'>
                    <ImageSkeleton containerClassName={skeletonClassName} />
                </div>
            )}
            {sources ? (
                <picture>
                    {sources?.map((source, index) => {
                        return (
                            <source
                                key={`key-${source?.src}-${index}`}
                                media={source?.media}
                                srcSet={
                                    isError
                                        ? source.src
                                        : `${CDN_ENDPOINT}/image/width=${source?.width},height=${source?.height},format=webp,quality=${source?.quality}/${source?.src}`
                                }
                            />
                        )
                    })}
                    {fill ? (
                        <Image
                            alt={alt}
                            className={`${className}`}
                            data-testid={dataTestID?.image}
                            fetchPriority={fetchPriority}
                            fill
                            onError={() => {
                                setSourceCDN(src as string)
                                setIsLoading(false)
                                setIsError(true)
                            }}
                            onLoad={() => {
                                setIsLoading(false)
                            }}
                            priority={priority !== undefined ? priority : true}
                            quality={quality}
                            sizes={sizes}
                            src={sourceCDN}
                            style={style}
                            unoptimized={true}
                        />
                    ) : (
                        <Image
                            alt={alt}
                            className={`${className}`}
                            data-testid={dataTestID?.image}
                            fetchPriority={fetchPriority}
                            height={height}
                            onError={() => {
                                setSourceCDN(src as string)
                                setIsLoading(false)
                                setIsError(true)
                            }}
                            onLoad={() => setIsLoading(false)}
                            priority={priority !== undefined ? priority : true}
                            quality={quality}
                            sizes={sizes}
                            src={sourceCDN}
                            style={style}
                            unoptimized={true}
                            width={width}
                        />
                    )}
                </picture>
            ) : fill ? (
                <Image
                    alt={alt}
                    className={`${className}`}
                    data-testid={dataTestID?.image}
                    fetchPriority={fetchPriority}
                    fill
                    onError={() => {
                        setSourceCDN(src as string)
                        setIsLoading(false)
                        setIsError(true)
                    }}
                    onLoad={() => setIsLoading(false)}
                    priority={priority !== undefined ? priority : true}
                    quality={quality}
                    sizes={sizes}
                    src={sourceCDN}
                    style={style}
                    unoptimized={true}
                />
            ) : (
                <Image
                    alt={alt}
                    className={`${className}`}
                    data-testid={dataTestID?.image}
                    fetchPriority={fetchPriority}
                    height={height}
                    onError={() => {
                        setSourceCDN(src as string)
                        setIsLoading(false)
                        setIsError(true)
                    }}
                    onLoad={() => setIsLoading(false)}
                    priority={priority !== undefined ? priority : true}
                    quality={quality}
                    sizes={sizes}
                    src={sourceCDN}
                    style={style}
                    unoptimized={true}
                    width={width}
                />
            )}
        </>
    )
}

export default ImageCDN

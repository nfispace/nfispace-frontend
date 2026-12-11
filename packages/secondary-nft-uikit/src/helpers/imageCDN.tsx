import Image, { ImageProps } from 'next/image'
import { useEffect, useState } from 'react'

import { CDN_ENDPOINT } from '@marketplace/secondary-nft/src/constants/api'

import ImageSkeleton from '../components/molecules/ImageSkeleton/ImageSkeleton'

interface ImageCDNProps extends ImageProps {
    className?: string
    sizes?: string
}

const ImageCDN = ({
    src,
    alt,
    width = 1000,
    height,
    fill,
    className,
    sizes,
    priority = true,
    quality = 50,
    style,
}: ImageCDNProps) => {
    const sourceCDNValue = `${CDN_ENDPOINT}/image/width=${width}${
        height ? `,height=${height}` : ''
    },format=webp,quality=${quality}/${src}`

    const [sourceCDN, setSourceCDN] = useState<string>(sourceCDNValue)
    const [loading, setIsLoading] = useState(false)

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
                    <ImageSkeleton />
                </div>
            )}
            {!fill ? (
                <Image
                    alt={alt}
                    className={`${className}`}
                    height={height}
                    onError={() => {
                        setSourceCDN(src as string)
                    }}
                    onLoad={() => setIsLoading(false)}
                    priority={priority !== undefined ? priority : true}
                    sizes={sizes}
                    src={sourceCDN}
                    style={style}
                    unoptimized={true}
                    width={width}
                />
            ) : (
                <Image
                    alt={alt}
                    className={`${className}`}
                    fill
                    height={height}
                    onError={() => {
                        setSourceCDN(src as string)
                    }}
                    onLoad={() => setIsLoading(false)}
                    priority={priority !== undefined ? priority : true}
                    sizes={sizes}
                    src={sourceCDN}
                    style={style}
                    unoptimized={true}
                />
            )}
        </>
    )
}

export default ImageCDN

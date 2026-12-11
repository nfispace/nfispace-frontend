import { StaticImport } from 'next/dist/shared/lib/get-img-props'
import Image, { ImageProps } from 'next/image'
import { useMemo, useState } from 'react'

import { CDN_ENDPOINT } from '@marketplace/secondary-nft/src/constants/api'

interface ISourceProps {
    src: string | StaticImport
    media?: string
    width?: number
    height?: number
    cloudFlareWidth?: number
    cloudFlareHeight?: number
}

export interface ImageTransformProps extends ImageProps {
    fill?: boolean
    cloudFlareWidth?: number
    cloudFlareHeight?: number
    sources?: ISourceProps[] // Array of sources for responsive images
}

const ImageTransform = ({
    src,
    alt,
    width = 250,
    height = 250,
    cloudFlareWidth,
    cloudFlareHeight,
    quality = 70,
    priority,
    fill,
    sources = [], // Default to an empty array if no sources provided
    ...props
}: ImageTransformProps) => {
    // Note : switch unuse tranfrom image
    const [disableImageTransform, setDisableImageTransform] = useState(false)

    // Nomte : image url
    const generateImageUrl = (
        source: string | StaticImport,
        cfWidth?: number,
        cfHeight?: number,
        width?: number | `${number}`,
        height?: number | `${number}`,
    ): string => {
        const str = (source as string)?.trim()
        if (str) {
            return disableImageTransform
                ? (str as string)
                : `${CDN_ENDPOINT}/image/width=${cfWidth || width},height=${
                      cfHeight || height
                  },quality=${quality},format=webp/${str}`
        }
        return ''
    }

    // Generate the primary image URL
    const imageUrl = useMemo(
        () => generateImageUrl(src, cloudFlareWidth, cloudFlareHeight, Number(width), Number(height)),
        [generateImageUrl, src, cloudFlareWidth, cloudFlareHeight, width, height],
    )

    // Generate the source URLs for the picture element
    const sourceElements = useMemo(() => {
        return sources.map((source, index) => (
            <source
                key={index}
                media={source.media}
                srcSet={generateImageUrl(
                    source.src,
                    source.width,
                    source.height,
                    source?.cloudFlareWidth,
                    source?.cloudFlareHeight,
                )}
            />
        ))
    }, [sources, generateImageUrl])

    return (
        <picture className={fill ? 'relative block h-full w-full' : undefined}>
            {/* Render <source> elements for each entry in the sources array */}
            {sourceElements}
            {/* Fallback to the default Image component */}
            <Image
                alt={alt}
                fill={fill}
                height={fill ? undefined : height}
                loading={sources.length > 0 && priority ? 'eager' : undefined}
                onError={() => setDisableImageTransform(true)}
                priority={sources.length > 0 ? false : priority}
                src={imageUrl}
                unoptimized={true}
                width={fill ? undefined : width}
                {...props}
            />
        </picture>
    )
}

export default ImageTransform

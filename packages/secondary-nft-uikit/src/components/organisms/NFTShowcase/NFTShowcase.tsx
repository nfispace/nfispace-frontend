import { useMemo } from 'react'

import useScreenSizeTailwind, { ScreenSize } from '@marketplace/secondary-nft/src/hooks/useScreenSizeTailwind'

import { padArray } from '../../../helpers/padArray'
import { Avatar } from '../../atoms/Avatar'

export interface INFTShowcaseProps {
    images: string[]
}

const Avatars = (props: { images: string[]; loop: number }) => {
    const { images, loop } = props
    const screen = useScreenSizeTailwind()

    return (
        <>
            {[...Array(loop).keys()].map((val) => {
                return (
                    <div
                        aria-hidden={val === 0 ? false : true}
                        className='flex animate-infinite-scroll flex-row'
                        key={`nft-showcase-img-container-${val}`}
                    >
                        {images?.map((image, i) => {
                            return (
                                <Avatar
                                    circle={false}
                                    cloudFlareHeight={screen === ScreenSize.Mobile ? 234 : 364}
                                    cloudFlareWidth={screen === ScreenSize.Mobile ? 234 : 364}
                                    key={`nft-showcase-img-container-${val}-${i}`}
                                    quality={90}
                                    radius='rounded-2xl'
                                    sectionClassName='mx-[17px] mobile:mx-[8px]'
                                    size={screen === ScreenSize.Mobile ? 180 : 280}
                                    src={image}
                                    type='IMAGE'
                                />
                            )
                        })}
                    </div>
                )
            })}
        </>
    )
}

const NFTShowcase = (props: INFTShowcaseProps) => {
    const { images } = props

    const formattedImages = useMemo(() => {
        return padArray(images, 6) || []
    }, [images])

    return (
        <div className='mx-[-16px] flex max-w-[1920px] flex-row overflow-hidden desktop:mx-[-48px]'>
            <Avatars images={formattedImages} loop={2} />
        </div>
    )
}

export default NFTShowcase

import Link from 'next/link'
import React, { useEffect, useRef, WheelEvent } from 'react'
import Carousel, { ResponsiveType } from 'react-multi-carousel'

import { BannerServiceGetBannersResponse } from '@marketplace/secondary-nft/src/services/secondary/data-contracts'

import ImageTransform from '../../../helpers/imageTransformation'
import { sanitizeHtml } from '../../../helpers/sanitizeHtml'
export interface IBannerProps {
    items: BannerServiceGetBannersResponse[]
}

interface CarouselWrapperProps {
    children: React.ReactNode
    carouselRef: React.RefObject<Carousel> // Replace 'any' with your Carousel type if available
}

const IMAGE_QUALITY = 70

const responsive: ResponsiveType = {
    LargeDesktop: {
        breakpoint: { max: 5000, min: 1441 },
        items: 1,
        slidesToSlide: 1, // optional, default to 1.
    },
    desktop: {
        breakpoint: { max: 1440, min: 1024 },
        items: 1,
        slidesToSlide: 1, // optional, default to 1.
    },
    tablet: {
        breakpoint: { max: 1023, min: 600 },
        items: 1,
        slidesToSlide: 1, // optional, default to 1.
    },
    mobile: {
        breakpoint: { max: 599, min: 0 },
        items: 1,
        slidesToSlide: 1, // optional, default to 1.
    },
}

const CustomDot = ({ onClick, ...rest }: { onClick: (index: number) => void; [x: string]: any }) => {
    const { active, index } = rest
    return active ? (
        <div className='mb-[13px] mr-1 h-[2px] w-[20px] cursor-pointer rounded-full bg-gray-50' onClick={() => onClick(index)} />
    ) : (
        <div
            className='mb-[13px] mr-1 h-[2px] w-[20px] cursor-pointer rounded-full bg-gray-50 opacity-30'
            onClick={() => onClick(index)}
        />
    )
}

const CarouselWrapper: React.FC<CarouselWrapperProps> = ({ children, carouselRef }) => {
    const lastScrollTime = useRef<number>(Date.now())
    const isScrolling = useRef<boolean>(false)
    const SCROLL_WAIT = 700 // milliseconds to wait between scrolls
    const MIN_DELTA = 10 // minimum delta to trigger scroll

    useEffect(() => {
        // Check if the DOM element exists
        const carouselContainer = carouselRef.current?.containerRef?.current

        if (carouselContainer) {
            const preventHorizontalSwipe = (e: globalThis.WheelEvent) => {
                // Check if it's a horizontal scroll attempt
                if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) {
                    e.preventDefault()
                }
            }

            carouselContainer.addEventListener('wheel', preventHorizontalSwipe, { passive: false })

            // Cleanup function to reset isScrolling when component unmounts
            return () => {
                isScrolling.current = false
                carouselContainer.removeEventListener('wheel', preventHorizontalSwipe)
            }
        }
    }, [])

    const handleWheel = (e: WheelEvent) => {
        // Ignore small movements
        if (Math.abs(e.deltaX) < MIN_DELTA) return

        // Prevent multiple scrolls while animation is happening
        if (isScrolling.current) return

        const now = Date.now()
        if (now - lastScrollTime.current > SCROLL_WAIT) {
            if (carouselRef?.current) {
                isScrolling.current = true
                if (e.deltaX > 0) {
                    carouselRef.current.next(1)
                } else if (e.deltaX < 0) {
                    carouselRef.current.previous(1)
                }
                lastScrollTime.current = now

                // Reset isScrolling after animation completes
                setTimeout(() => {
                    isScrolling.current = false
                }, SCROLL_WAIT)
            }
        }
    }

    return (
        <div
            className='max-h-[707px] w-full mobile:aspect-[430/220] tablet:aspect-[768/300] desktop:aspect-[1440/470]'
            onWheel={handleWheel}
        >
            {children}
        </div>
    )
}

export const Banner = (props: IBannerProps) => {
    const { items } = props

    let carouselRef = useRef<Carousel>(null)

    const handleClickCarousel = (index: number) => {
        if (carouselRef?.current) {
            carouselRef?.current?.goToSlide(index)
        }
    }

    return (
        <CarouselWrapper carouselRef={carouselRef}>
            <Carousel
                arrows={false}
                autoPlay={items?.length > 1 ? true : false}
                autoPlaySpeed={5000}
                customDot={<CustomDot onClick={handleClickCarousel} />}
                infinite={items?.length > 1 ? true : false}
                pauseOnHover={false}
                ref={carouselRef}
                responsive={responsive}
                shouldResetAutoplay={false}
                showDots={items?.length > 1 ? true : false}
            >
                {items?.map((item, index) => {
                    return (
                        <div
                            className='relative mt-[80px] max-h-[627px] w-full max-w-[3840px] flex-col overflow-hidden mobile:aspect-[430/220] tablet:aspect-[768/300] desktop:aspect-[1440/470]'
                            key={index}
                        >
                            <div className='pointer-events-none absolute h-full w-full after:absolute after:h-full after:w-full after:bg-[#1B1C1B80]'>
                                <ImageTransform
                                    alt={`banner-${item?.title}`}
                                    className='object-cover'
                                    fetchPriority={index === 0 ? 'high' : 'low'}
                                    fill
                                    height={430}
                                    priority={index === 0 ? true : false}
                                    quality={IMAGE_QUALITY}
                                    sources={[
                                        {
                                            media: '(max-width:599px)',
                                            width: 430,
                                            height: 430,
                                            src: item?.image || '',
                                        },
                                        {
                                            media: '(max-width:767px)',
                                            width: 767,
                                            height: 767,
                                            src: item?.image || '',
                                        },
                                        {
                                            media: '(max-width:1023px)',
                                            width: 1023,
                                            height: 1023,
                                            src: item?.image || '',
                                        },
                                        {
                                            media: '(max-width:1279px)',
                                            width: 1279,
                                            height: 1279,
                                            src: item?.image || '',
                                        },
                                        {
                                            media: '(max-width:1599px)',
                                            width: 1440,
                                            height: 1440,
                                            src: item?.image || '',
                                        },
                                        {
                                            media: '(max-width:1919px)',
                                            width: 1600,
                                            height: 1600,
                                            src: item?.image || '',
                                        },
                                        {
                                            media: '(max-width:2559px)',
                                            width: 1920,
                                            height: 1920,
                                            src: item?.image || '',
                                        },
                                        {
                                            media: '(min-width:2560px)',
                                            width: 2560,
                                            height: 2560,
                                            src: item?.image || '',
                                        },
                                    ]}
                                    src={item?.image || ''}
                                    unoptimized={true}
                                    width={430}
                                />
                            </div>
                            <div className='relative flex h-full w-full items-center justify-center mobile:px-spacing-lg mobile:py-spacing-lg tablet:px-spacing-lg desktop:px-[128px] desktop:py-spacing-xl'>
                                <div className='flex w-full flex-col items-center justify-center mobile:max-w-[406px] tablet:max-w-[80%] desktop:max-w-[709px]'>
                                    <div className='typo-h1-semi whitespace-nowrap text-colors-text-on-brand mobile:typo-h4-semi miniMobile:typo-body1-semi tablet:typo-h3-semi desktop:typo-h1-semi '>
                                        {item?.title}
                                    </div>
                                    <div
                                        className='typo-small-reg text-center text-colors-text-on-brand desktop:typo-h4-reg  mobile:line-clamp-3 desktop:mt-4'
                                        dangerouslySetInnerHTML={{ __html: sanitizeHtml(item?.description) }}
                                    />
                                    <Link
                                        aria-label={`click-banner-button-${item?.title}`}
                                        href={{ pathname: item?.button_link }}
                                    >
                                        <div className=' gradient-border-mask flex h-[32px] w-[200px] items-center justify-center rounded-full p-spacing-md backdrop-blur-[8px] before:rounded-full before:border before:bg-gradient-to-t before:from-[#ffffff20] before:to-[#ffffff60] before:bg-clip-border before:bg-origin-border hover:cursor-pointer mobile:mt-[16px] mobile:w-[200px] miniMobile:mt-[16px] miniMobile:w-[200px] tablet:mt-[16px] desktop:mt-[24px] desktop:h-[60px] desktop:w-[428px]'>
                                            <span className='typo-body3-semi text-colors-text-on-brand desktop:typo-body1-semi'>
                                                {item?.button_name}
                                            </span>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </Carousel>
        </CarouselWrapper>
    )
}

export default Banner

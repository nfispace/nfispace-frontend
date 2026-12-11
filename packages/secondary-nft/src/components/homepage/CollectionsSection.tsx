import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import throttle from 'lodash/throttle'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useEffect, useMemo, useRef } from 'react'
import Carousel, { type ResponsiveType } from 'react-multi-carousel'

import { type CurrencyType } from '@marketplace/secondary-nft-uikit/src/components/organisms/NFTCard'

import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'

const Button = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Button/Button'))
const ChevronLeftIcon = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ChevronLeftIcon/ChevronLeftIcon')
)
const ChevronRightIcon = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ChevronRightIcon/ChevronRightIcon')
)
const NewCollectionCard = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/organisms/NewCollectionCard/NewCollectionCard')
)
const NewCollectionSkeletonCard = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/organisms/NewCollectionSkeletonCard/NewCollectionSkeletonCard')
)

export interface ICollectionsSection {
    data: {
        supply: number
        floorPrice: number
        floorPriceCurrency: CurrencyType
        imageSrc: string
        link?: string
        key?: string
        isVerify?: boolean
    }[]
    loading?: boolean
    wordings: {
        title: string
        buttonLabel: string
        floorPrice: string
        supply: string
    }
}

interface CarouselWrapperProps {
    children: React.ReactNode
    carouselRef: React.RefObject<Carousel> // Replace 'any' with your Carousel type if available
}

const CarouselWrapper: React.FC<CarouselWrapperProps> = ({ children, carouselRef }) => {
    const MIN_DELTA = 30 // minimum delta to trigger scroll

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
                carouselContainer.removeEventListener('wheel', preventHorizontalSwipe)
                throttledWheelHandler.cancel()
            }
        }
    }, [])

    // Create a throttled wheel handler using useCallback to maintain reference
    const throttledWheelHandler = useMemo(
        () =>
            throttle(
                (e: React.WheelEvent<HTMLDivElement>) => {
                    // Check if carousel reference exists
                    if (!carouselRef.current) return

                    // Ignore events where vertical scrolling is dominant
                    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) + MIN_DELTA) return

                    // Ignore small movements
                    if (Math.abs(e.deltaX) < MIN_DELTA) return

                    if (e.deltaX > 0) {
                        carouselRef.current.next(2)
                    } else if (e.deltaX < 0) {
                        carouselRef.current.previous(2)
                    }
                },
                300,
                { leading: true, trailing: false }
            ),
        []
    )

    return (
        <div
            onWheel={(e) => {
                throttledWheelHandler(e)
            }}
        >
            {children}
        </div>
    )
}

const CollectionsSection = (props: ICollectionsSection) => {
    const { wordings, data, loading } = props

    const responsive: ResponsiveType = {
        LargeDesktop: {
            breakpoint: { max: 5000, min: 1441 },
            items: 5,
            slidesToSlide: 1, // optional, default to 1.
            partialVisibilityGutter: 24.99
        },
        desktop: {
            breakpoint: { max: 1440, min: 1024 },
            items: 4,
            slidesToSlide: 1 // optional, default to 1.
        },
        tablet: {
            breakpoint: { max: 1023, min: 600 },
            items: 2,
            slidesToSlide: 1, // optional, default to 1.
            paritialVisibilityGutter: 33
        },
        mobile: {
            breakpoint: { max: 599, min: 0 },
            items: 2,
            slidesToSlide: 1 // optional, default to 1.
        }
    }

    let carouselRef = useRef<Carousel>(null)

    const CustomLeftArrow = ({ onClick }: { onClick?: () => void }) => {
        return (
            <button
                aria-label='Previous slide'
                className='bg-gradient-[165deg] mobile:h-8 mobile:w-8 mobile:-left-[11px] desktop:left-[9.75px] absolute left-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#FFFFFF33] from-black from-[10%] to-transparent to-[178%] shadow-[0_8px_8px_0_#0000000A,0_0_4px_0_#0000000A]'
                data-testid='carousel-left-control'
                onClick={onClick}
                type='button'
            >
                <ChevronLeftIcon color='#FFF' size={32} />
            </button>
        )
    }

    const CustomRightArrow = ({ onClick }: { onClick?: () => void }) => {
        return (
            <button
                aria-label='Next slide'
                className='bg-gradient-[165deg] mobile:h-8 mobile:w-8 mobile:right-[5px] tablet:right-4 desktop:right-0 absolute flex h-12 w-12 items-center justify-center rounded-full border border-[#FFFFFF33] from-black from-10% to-transparent to-[178%] shadow-[0_8px_8px_0_#0000000A,0_0_4px_0_#0000000A]'
                data-testid='carousel-right-control'
                onClick={onClick}
                type='button'
            >
                <ChevronRightIcon color='#FFF' size={32} />
            </button>
        )
    }

    return (
        <>
            <div className='mobile:min-w-[304px] mb-8 mt-10 flex h-max w-full flex-row items-center justify-between gap-8 px-2'>
                <p className='mobile:typo-body2-semi typo-h3-semi text-colors-text-primary'>{wordings.title}</p>
                <div className='gap-spacing-3xl flex h-max w-max flex-row'>
                    <Link aria-label='view all collections by newest' href={{ pathname: `/explore` }}>
                        <Button
                            ariaLabel='view all collections by newest'
                            customHeight='h-11 mobile:h-[32px]'
                            customWidth='w-max mobile:w-[104px]'
                            rounded='rounded-radius-lg mobile:rounded-full'
                            type='secondary'
                        >
                            <div className='flex flex-row items-center justify-center gap-2'>
                                <p className='mobile:typo-body3-semi typo-body2-semi text-colors-component-buttons-secondary-foreground'>
                                    {wordings.buttonLabel}
                                </p>
                                <FontAwesomeIcon
                                    className='colors-component-buttons-secondary-foreground w-[11px] font-[900]'
                                    icon={faArrowRight}
                                    width={12}
                                />
                            </div>
                        </Button>
                    </Link>
                </div>
            </div>
            {!loading && data?.length > 0 ? (
                <>
                    <div className='mobile:min-w-[304px] mobile:w-[calc(100%+16px)] relative w-full'>
                        <CarouselWrapper carouselRef={carouselRef}>
                            <Carousel
                                className='mobile:overflow-visible relative'
                                containerClass='pb-2'
                                customLeftArrow={<CustomLeftArrow />}
                                customRightArrow={<CustomRightArrow />}
                                customTransition='300ms ease-in-out'
                                draggable={false}
                                infinite={true}
                                itemClass='pr-4'
                                keyBoardControl={true}
                                partialVisible={true}
                                ref={carouselRef}
                                responsive={responsive}
                                ssr={true}
                                swipeable={true}
                                transitionDuration={500}
                            >
                                {data &&
                                    data?.map((item, index) => (
                                        <NewCollectionCard
                                            floorCurrency={item?.floorPrice !== 0 ? item?.floorPriceCurrency : ''}
                                            floorPrice={item?.floorPrice !== 0 ? statNumber(item?.floorPrice) : '-'}
                                            imageSrc={item?.imageSrc}
                                            isVerify={item?.isVerify}
                                            key={`new-collection-card-${index}`}
                                            link={`/collection/${item?.link}` || '#'}
                                            supply={item?.supply}
                                            wordings={{
                                                collectionName: item?.key,
                                                supply: wordings?.supply,
                                                floorPrice: wordings?.floorPrice,
                                                unit: mappingCurrency(item?.floorPriceCurrency)
                                            }}
                                        />
                                    ))}
                            </Carousel>
                        </CarouselWrapper>
                    </div>
                </>
            ) : (
                <div className={`relative w-full overflow-x-hidden`} key={`skeleton-group-collection`}>
                    <div className='mobile:gap-2 relative flex flex-nowrap gap-4 pb-2 pt-1.5'>
                        {Array(6)
                            .fill(undefined)
                            .map((_, index) => {
                                return (
                                    <NewCollectionSkeletonCard
                                        key={`homepage-new-collection-skeleton-card-${index}`}
                                        widthClass={`desktop:min-w-[calc(100%/4.15-16px)] tablet:min-w-[calc(100%/2.2-16px)] mobile:min-w-[calc(100%/2-16px)]`}
                                    />
                                )
                            })}
                    </div>
                </div>
            )}
        </>
    )
}

export default CollectionsSection

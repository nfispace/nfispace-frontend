import { Skeleton } from '../../atoms/Skeleton'

interface INFTCardSkeletonCardProps {
    key?: string
}

const NFTCardSkeletonCard = (props: INFTCardSkeletonCardProps) => {
    const { key } = props
    return (
        <div
            className={`relative flex aspect-[256/362] flex-col items-start justify-start overflow-hidden rounded-[10px]`}
            key={key}
        >
            <div className={`relative aspect-square h-full w-full cursor-pointer overflow-hidden`}>
                <div className='relative aspect-square h-full bg-zinc-800'></div>
            </div>
            <div className={`absolute bottom-0 flex h-fit w-full flex-col items-start justify-start overflow-hidden bg-zinc-900`}>
                <div className='absolute -top-8 -z-0 flex h-6 w-full cursor-pointer justify-between px-2 desktop:bottom-3'></div>
                <div className='h-[2px] w-full' />
                <div className={`relative w-full rounded-b-[10px] bg-zinc-900`}>
                    <div className='flex cursor-pointer flex-col items-start justify-start gap-1 p-2 desktop:px-3 desktop:pb-3 desktop:pt-3'>
                        <div className='typo-small-med inline-flex h-[18px] items-center justify-center gap-1 desktop:typo-body2-med desktop:h-6'>
                            <Skeleton
                                active
                                className='h-[10px] w-28 mobile:h-[6px] mobile:w-10 tablet:h-[8px] tablet:w-12'
                                height={10}
                                type={'square'}
                            />
                        </div>
                        <div className='grid w-full grid-cols-2 items-start justify-start gap-2'>
                            <div className='flex h-[36px] w-full flex-col justify-center gap-2 desktop:h-[42px] '>
                                <Skeleton active className='h-[18px] w-8 mobile:w-6 tablet:w-6' height={10} type={'square'} />
                                <Skeleton
                                    active
                                    className='h-[18px] w-16 mobile:w-10 tablet:w-14 desktop:h-6'
                                    height={10}
                                    type={'square'}
                                />
                            </div>
                            <div className='flex h-[36px] w-full flex-col justify-center gap-2 desktop:h-[42px]'>
                                <Skeleton active className='h-[18px] w-8 mobile:w-6 tablet:w-6' height={10} type={'square'} />
                                <Skeleton
                                    active
                                    className='h-[18px] w-16 mobile:w-10 tablet:w-14 desktop:h-6'
                                    height={10}
                                    type={'square'}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NFTCardSkeletonCard

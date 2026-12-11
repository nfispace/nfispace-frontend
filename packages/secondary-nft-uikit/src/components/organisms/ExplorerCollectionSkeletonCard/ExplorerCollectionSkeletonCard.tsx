import { Skeleton } from '../../atoms/Skeleton'
interface IExplorerCollectionSkeletonCardProps {
    key?: string
}
export const ExplorerCollectionSkeletonCard = (props: IExplorerCollectionSkeletonCardProps) => {
    const { key } = props
    return (
        <div
            className='relative aspect-square h-auto w-full max-w-[500px] cursor-pointer flex-col overflow-hidden rounded-[10px] tablet:aspect-[352/274] desktop:aspect-[324/254]'
            key={key}
        >
            <div className='absolute h-full w-full overflow-hidden'>
                <div className='h-full bg-zinc-900 object-cover'></div>
            </div>
            <div className='absolute flex h-full w-full flex-col items-center justify-center gap-6 px-[16px] pb-[14px] pt-[24px] mobile:gap-[14px] tablet:px-[20px] tablet:py-[39px] desktop:px-[20px] desktop:py-[39px]'>
                <div className='flex w-full flex-col items-center gap-spacing-md'>
                    <div className='relative aspect-square overflow-hidden rounded-radius-sm mobile:w-[41.88%] tablet:h-[100px] tablet:w-[100px] desktop:w-[25%] desktop:max-w-[80px]'>
                        <div className='h-full animate-pulse bg-zinc-800 object-cover'></div>
                    </div>
                    <Skeleton active className='h-[24px] w-[80px]' height={16} type={'square'} />
                </div>
                <div className='flex w-full flex-row items-center gap-2 tablet:p-2 desktop:p-1'>
                    <div className='flex w-full flex-col items-center gap-1.5 rounded-radius-xs'>
                        <Skeleton active className='h-[18px] w-[60px]' height={12} type={'square'} />
                        <Skeleton active className='h-[18px] w-[60px]' height={12} type={'square'} />
                    </div>
                    <div className='h-6 border-r border-r-zinc-800'></div>
                    <div className='flex w-full flex-col items-center gap-1.5 rounded-radius-xs'>
                        <Skeleton active className='h-[18px] w-[60px]' height={12} type={'square'} />
                        <Skeleton active className='h-[18px] w-[60px]' height={12} type={'square'} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ExplorerCollectionSkeletonCard

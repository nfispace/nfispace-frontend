import { Skeleton } from '../../atoms/Skeleton'

export interface INewCollectionSkeletonCardProps {
    widthClass?: string
}

const NewCollectionSkeletonCard = (props: INewCollectionSkeletonCardProps) => {
    const { widthClass } = props
    return (
        <div
            className={`relative flex aspect-square animate-pulse items-end rounded-[10px] bg-zinc-900 p-spacing-xl ${
                widthClass ? widthClass : 'w-full'
            }`}
        >
            <div className='absolute left-0 top-0 z-0 h-full w-full overflow-hidden rounded-[10px]' />
            <div className='z-20 flex h-max w-full flex-col'>
                <Skeleton active className='mb-1.5 h-6 w-[100px]' height={24} type={'square'} />
                <div className='flex h-max w-full justify-between'>
                    <div className='flex flex-col'>
                        <Skeleton active className='mb-1.5 h-5 w-14' height={14} type={'square'} />
                        <Skeleton active className='h-6 w-14' height={16} type={'square'} />
                    </div>
                    <div className='flex flex-col'>
                        <Skeleton active className='mb-1.5 h-5 w-14' height={14} type={'square'} />
                        <Skeleton active className='h-6 w-14' height={16} type={'square'} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default NewCollectionSkeletonCard

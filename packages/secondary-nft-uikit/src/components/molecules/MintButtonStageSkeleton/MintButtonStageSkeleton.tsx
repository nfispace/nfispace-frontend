import { Skeleton } from '../../atoms/Skeleton'

const MintButtonStageSkeleton = () => {
    return (
        <div className='relative flex w-full max-w-[880px] flex-col gap-8 overflow-hidden rounded-2xl p-6'>
            <div className='z-10 flex flex-col gap-spacing-xl'>
                <Skeleton active className='w-[120px] rounded' height={30} type={'square'} />
                <div className='border-t border-[#FFFFFF1A]' />
                <div className='flex flex-col gap-spacing-xl text-right'>
                    <div className='flex justify-between'>
                        <Skeleton active className='w-[117px] rounded' height={24} type={'square'} />
                        <Skeleton active className='w-[54px] rounded' height={24} type={'square'} />
                    </div>
                    <div className='flex justify-between'>
                        <Skeleton active className='w-[78px] rounded' height={24} type={'square'} />
                        <div className='flex flex-col justify-end'>
                            <Skeleton active className='w-[59px] rounded' height={24} type={'square'} />
                            <div className='w-fit self-end'>
                                <Skeleton active className='mt-[4px] w-[20px] rounded' height={20} type={'square'} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='z-10 flex w-full items-center gap-spacing-xl'>
                <div className='w-[20%]'>
                    <Skeleton active className=' rounded-3xl' height={48} type={'square'} />
                </div>
                <div className='w-[80%]'>
                    <Skeleton active className='rounded-3xl' height={48} type={'square'} />
                </div>
            </div>
            <div className='z-10 mt-[-24px]'>
                <Skeleton active className='w-[165px] rounded' height={24} type='square' />
            </div>
            <div className='absolute left-0 top-0 h-full w-full bg-[#1B1C1B8F]/80 backdrop-blur-[60px]'></div>
        </div>
    )
}

export default MintButtonStageSkeleton

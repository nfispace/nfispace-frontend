import dynamic from 'next/dynamic'

const Skeleton = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Skeleton/Skeleton'))

interface IProfileSkeletonProps {
    showModeSwitch: boolean
    showPrice: boolean
}

/** Placeholder for the price and action rows while the page data loads. */
const ProfileSkeleton = ({ showModeSwitch, showPrice }: IProfileSkeletonProps) => (
    <div className='mt-spacing-xl desktop:mt-spacing-3xl'>
        {showModeSwitch && <Skeleton active className='rounded-radius-sm w-[170px]' height={44} type={'square'} />}
        {showPrice && (
            <div className='desktop:flex-row tablet:justify-between desktop:justify-between mobile:flex-col mobile:gap-spacing-md flex'>
                <div className='mobile:gap-spacing-md mobile:flex mobile:flex-col tablet:gap-spacing-md tablet:flex tablet:flex-col'>
                    <div className='typo-body3-med text-colors-text-secondary'>
                        <Skeleton active className='rounded-radius-4xl my-[5px] h-5 w-[80px]' height={10} type={'square'} />
                    </div>
                    <div className='flex gap-2'>
                        <Skeleton active className='rounded-radius-4xl my-[5px] w-[220px]' height={20} type={'square'} />
                    </div>
                </div>
            </div>
        )}
        <div className='gap-spacing-xl desktop:flex-nowrap tablet:flex-nowrap mt-spacing-xl desktop:mt-spacing-3xl flex w-full flex-wrap justify-between'>
            <Skeleton active className='rounded-radius-4xl w-[300px]' height={48} type={'square'} />
        </div>
    </div>
)

export default ProfileSkeleton

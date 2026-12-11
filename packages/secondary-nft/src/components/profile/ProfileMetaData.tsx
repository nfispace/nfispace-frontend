import dynamic from 'next/dynamic'

import { Skeleton } from '@marketplace/secondary-nft-uikit/src/components/atoms/Skeleton'

import useAddToast from '@hooks/useAddToast'
import { hideText } from '@utils/hideText'

const Avatar = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Avatar/Avatar'))
const Button = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Button/Button'))
const CopyIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/CopyIcon/CopyIcon'))
const ShareIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ShareIcon/ShareIcon'))
const EllipsisButtonMobile = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/molecules/EllipsisButtonMobile/EllipsisButtonMobile')
)

interface INftProfileMetaData {
    wordings: {
        walletAddress: string
        share: string
        copy: string
    }
    address: string
    profileImage: string
    profileType: 'IMAGE' | 'IDENTICON'
    onClickShare: () => void
    isLoading: boolean
}

const ProfileMetaData = (props: INftProfileMetaData) => {
    const { wordings, address, onClickShare, profileImage, profileType, isLoading } = props

    const addToast = useAddToast()

    const handleShare = () => {
        onClickShare()
    }

    const copyContent = async (text: string) => {
        await navigator.clipboard.writeText(text)

        addToast({
            context: wordings.copy + ' ' + hideText(address),
            type: 'success'
        })
    }
    return (
        <div className='desktop:items-center  mobile:mt-2 mobile:mb-6 mb-10 flex h-max w-full flex-row justify-between'>
            <div className='gap-spacing-3xl  flex h-max w-full flex-row items-center'>
                {/* display desktop */}
                <div className='desktop:block hidden'>
                    {isLoading ? (
                        <Skeleton active className='max-h-[144px] min-h-[144px] w-[144px] rounded-2xl' type='square' />
                    ) : (
                        <Avatar
                            circle={false}
                            fetchPriority='high'
                            imageClassName='border-[4px] border-colors-border-secondary '
                            priority={true}
                            radius='rounded-2xl'
                            size={144}
                            src={profileImage}
                            type={profileType}
                        />
                    )}
                </div>
                {/* display mobile, tablet */}
                <div className='desktop:hidden block'>
                    {isLoading ? (
                        <Skeleton active className='max-h-[78px] min-h-[78px] w-[78px] rounded-md' type='square' />
                    ) : (
                        <Avatar
                            circle={false}
                            fetchPriority='high'
                            imageClassName='border-[2px] border-colors-border-secondary '
                            priority={true}
                            radius='rounded-md'
                            size={78}
                            src={profileImage}
                            type={profileType}
                        />
                    )}
                </div>
                <div className='mobile:gap-spacing-xs tablet:gap-[18px] desktop:gap-spacing-xs tablet:h-full desktop:h-max flex flex-col '>
                    <span className='mobile:typo-small-reg typo-body3-reg text-colors-text-secondary'>
                        {wordings.walletAddress}
                    </span>
                    <div className='flex w-full flex-row gap-2'>
                        {/* display desktop */}
                        <h1 className=' text-colors-text-brand'>
                            <span className='tablet:block desktop:block typo-body3-semi hidden'>{address}</span>
                            <span className='mobile:block typo-small-med hidden'>{hideText(address)}</span>
                        </h1>{' '}
                        <div className='cursor-pointer' onClick={() => copyContent(address)}>
                            <CopyIcon color='var(--colors-text-secondary)' size={16} />
                        </div>
                    </div>
                </div>
            </div>
            <div className='mobile:pt-[19px] tablet:pt-[17px]'>
                {/* display tablet, desktop */}
                <div className='tablet:block desktop:block hidden'>
                    <Button
                        customHeight='tablet:h-[34px] desktop:h-10 bg-colors-background-secondary border-colors-border-primary'
                        customWidth='w-max'
                        onClick={handleShare}
                        type='secondary'
                    >
                        <div className='flex items-center justify-center p-1'>
                            <ShareIcon color='var(--colors-text-primary)' size={16} />
                            <p className='text-colors-text-primary typo-small-semi ml-1'>{wordings.share}</p>
                        </div>
                    </Button>
                </div>
                {/* display mobile */}
                <div className='mobile:block hidden'>
                    <EllipsisButtonMobile
                        listItem={[
                            {
                                icon: <ShareIcon color='var(--colors-text-primary)' size={16} />,
                                onClick: handleShare,
                                wordings: {
                                    label: wordings.share
                                }
                            }
                        ]}
                    />
                </div>
            </div>
        </div>
    )
}

export default ProfileMetaData

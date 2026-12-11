import Trans from 'next-translate/Trans'
import Link from 'next/link'

import { Avatar } from '../../atoms/Avatar'
import Button from '../../atoms/Button/Button'
import { IMainModalProps } from '../../molecules/MainModal'
import MainModal from '../../molecules/MainModal/MainModal'

export interface IMintSuccessModalProps extends IMainModalProps {
    tokenReceiveImage: string
    itemCount: number
    collectionLink: string
    onViewItem: () => void
    wordings: {
        mintComplete: string
        dropSingleNftReceived: string
        dropMultiNftReceived: string
        dropMintSuccessfulDesc: string
        viewNfts: string
        viewNft: string
    }
}

export const MintSuccessModal = (props: IMintSuccessModalProps) => {
    const { title, onClose, visible, tokenReceiveImage, itemCount, collectionLink = '', onViewItem, wordings } = props

    return (
        <MainModal
            closeIconClassName='!w-[12px] !h-[28px]'
            containerClassName='flex flex-column p-8'
            onClose={onClose}
            title={title}
            titleCss='typo-h3-semi text-colors-text-primary'
            visible={visible}
            widthCss={'desktop:w-[409px] tablet:w-[409px] mobile:w-[calc(100%-32px)]'}
            wrapperClassName='mobile:w-full flex items-center justify-center'
        >
            <div className='no-scrollbar overflow-scroll'>
                <p className='typo-h4-semi mb-6 text-center text-colors-text-primary'>{wordings?.mintComplete}</p>
                <div className='flex items-center justify-center'>
                    <Avatar
                        circle={false}
                        cloudFlareHeight={280}
                        cloudFlareWidth={280}
                        quality={80}
                        radius='rounded-lg'
                        sectionClassName='w-fit'
                        size={154}
                        src={tokenReceiveImage}
                        type='IMAGE'
                    />
                </div>
                <p className='typo-body2-semi mt-4 text-center text-colors-text-primary'>{`${itemCount} ${
                    itemCount > 1 ? wordings?.dropMultiNftReceived : wordings?.dropSingleNftReceived
                }`}</p>
                <p className='typo-body3-reg mt-3 text-center text-colors-text-primary'>
                    <Trans
                        components={[
                            <Link
                                className='typo-body3-reg cursor-pointer break-words text-colors-text-brand'
                                href={collectionLink}
                                key={0}
                                target='_blank'
                            />,
                        ]}
                        i18nKey={wordings?.dropMintSuccessfulDesc}
                    />
                </p>
                <div className='mt-10 flex flex-row gap-4'>
                    <Button
                        customWidth='w-full'
                        onClick={() => {
                            onViewItem()
                        }}
                        type='primary'
                    >
                        <p className='typo-body2-semi'>{itemCount > 1 ? wordings?.viewNfts : wordings?.viewNft}</p>
                    </Button>
                </div>
            </div>
        </MainModal>
    )
}

export default MintSuccessModal

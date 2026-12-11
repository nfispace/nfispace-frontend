import Link from 'next/link'

import { NftServiceNftResponse } from '@marketplace/secondary-nft/src/services/secondary/data-contracts'

import { hideText } from '../../../../../secondary-nft/src/utils/hideText'
import { Avatar } from '../../atoms/Avatar'
import Button from '../../atoms/Button/Button'
import { ErrorIcon } from '../../atoms/Icons/ErrorIcon'
import { ExternalLinkIcon } from '../../atoms/Icons/ExternalLinkIcon'
import { IMainModalProps } from '../../molecules/MainModal'
import MainModal from '../../molecules/MainModal/MainModal'

export interface ISweepFloorSuccessModalProps extends IMainModalProps {
    wordings: {
        youReceived: string
        transaction: string
        viewMyNft: string
        close: string
        buyNftPartialFail: string
    }
    nftList: NftServiceNftResponse[]
    txHash: string
    onViewItem: () => void
    failTokenIDs?: string[]
}

export const SweepFloorSuccessModal = (props: ISweepFloorSuccessModalProps) => {
    const { nftList, onClose, title, visible, wordings, txHash, onViewItem, failTokenIDs } = props

    return (
        <MainModal
            containerClassName='flex flex-column !bg-colors-background-tertiary'
            isShowCloseButton={false}
            onClose={onClose}
            outerWrapperClassName='mobile:!overflow-y-scroll'
            title={title}
            visible={visible}
            widthCss='min-w-[340px] w-full mobile:!max-h-none'
        >
            <div className='border-b border-colors-border-primary px-[32px] py-[24px]'>
                <p className='typo-body1-semi text-center text-colors-text-primary'>{wordings.youReceived}</p>
            </div>
            <div className='border-b border-colors-border-primary px-[44px] py-[16px]'>
                <div className='no-scrollbar flex max-h-[380px] flex-col gap-2 overflow-y-scroll'>
                    {nftList?.map((nft, i) => {
                        return (
                            <div className='flex flex-row items-center gap-2 p-2' key={`sweep-floor-success-nft-${i}`}>
                                <Avatar
                                    circle={false}
                                    cloudFlareHeight={80}
                                    cloudFlareWidth={80}
                                    quality={80}
                                    radius='rounded-lg border-none'
                                    sectionClassName='w-fit'
                                    size={60}
                                    src={nft?.image}
                                    type='IMAGE'
                                />
                                <div className='flex w-full flex-row items-center justify-between'>
                                    <div className='flex flex-col'>
                                        <p className='typo-body2-semi max-w-[130px] truncate text-colors-text-primary'>
                                            {nft?.name}
                                        </p>
                                        <p className='typo-small-reg max-w-[130px] truncate text-colors-text-primary'>
                                            {nft?.collection_name}
                                        </p>
                                    </div>
                                    {/* TODO : sweep floor force buy 1 NFT per id */}
                                    {failTokenIDs?.includes(nft?.token_id || '') ? (
                                        <ErrorIcon />
                                    ) : (
                                        <p className='typo-body2-semi min-w-5 text-center text-colors-text-primary'>1</p>
                                    )}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
            <div className='flex flex-col gap-4 px-[26px] py-4'>
                <div className='flex flex-row items-center justify-between'>
                    <p className='typo-body3-reg text-colors-text-secondary'>{wordings.transaction}</p>
                    <Link
                        className='flex items-center gap-1 text-colors-text-brand desktop:typo-body3-med'
                        href={`${process.env.NEXT_PUBLIC_EXPLORER_URL}/tx/${txHash}`}
                        target='_blank'
                    >
                        <p className='typo-body3-med'>{hideText(txHash, 4, 6)}</p>
                        <ExternalLinkIcon color='var(--colors-text-brand)' size={16} />
                    </Link>
                </div>
                {failTokenIDs && failTokenIDs?.length > 0 && (
                    <div className='typo-small-reg max-w-[320px] break-words rounded-lg border border-colors-foreground-warning-primary p-[6px] text-center text-colors-text-warning'>
                        {wordings?.buyNftPartialFail}
                    </div>
                )}
                <Button customWidth='w-full' onClick={() => onViewItem()} type='primary'>
                    <p className='typo-body2-semi'>{wordings.viewMyNft}</p>
                </Button>
                <Button customWidth='w-full' onClick={onClose} type='secondary modal'>
                    <p className='typo-body2-semi'>{wordings.close}</p>
                </Button>
            </div>
        </MainModal>
    )
}

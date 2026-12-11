import dynamic from 'next/dynamic'
import Link from 'next/link'

import EllipsisButtonMobile from '@marketplace/secondary-nft-uikit/src/components/molecules/EllipsisButtonMobile/EllipsisButtonMobile'

import { hideText } from '@utils/hideText'

import { IProfileWordings } from './types'

const Button = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Button/Button'))
const ShareIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ShareIcon/ShareIcon'))
const TransferIcon = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/TransferIcon/TransferIcon')
)

interface IProfileHeaderProps {
    storeName: string
    storeContractAddress: string
    nftName: string
    ownerBy: string
    walletAddress?: string
    isOwner: boolean
    ownerQuantity: number
    onClickShare?: () => void
    onTransfer?: () => void
    wordings: Pick<IProfileWordings, 'share' | 'transfer' | 'ownerBy'>
}

/** Collection link, NFT name, owner, and the share / transfer buttons. */
const ProfileHeader = ({
    storeName,
    storeContractAddress,
    nftName,
    ownerBy,
    walletAddress,
    isOwner,
    ownerQuantity,
    onClickShare,
    onTransfer,
    wordings
}: IProfileHeaderProps) => {
    const canShowTransfer = walletAddress && isOwner
    const hasNothingToTransfer = !ownerQuantity

    const mobileMenuItems = [
        {
            height: 'h-[38px]',
            icon: <ShareIcon color='var(--colors-foreground-secondary)' size={16} />,
            onClick: () => onClickShare(),
            width: 'w-[180px]',
            wordings: { label: wordings?.share }
        },
        ...(canShowTransfer
            ? [
                  {
                      height: 'h-[38px]',
                      icon: <TransferIcon color='var(--colors-component-buttons-secondary-foreground)' size={13} />,
                      onClick: () => onTransfer(),
                      width: 'w-[180px]',
                      wordings: { label: wordings?.transfer }
                  }
              ]
            : [])
    ]

    return (
        <div>
            <div className='flex items-center justify-between'>
                <Link
                    className='typo-body2-semi text-colors-component-buttons-tertiary-foreground'
                    href={`/collection/` + storeContractAddress}
                >
                    {storeName}
                </Link>
                <div className='desktop:hidden'>
                    <EllipsisButtonMobile listItem={mobileMenuItems} />
                </div>

                <div className='mobile:hidden tablet:hidden flex gap-2'>
                    {canShowTransfer && (
                        <Button
                            ariaLabel='button-transfer-nft'
                            customHeight='h-[40px]'
                            customWidth='w-[100px]'
                            disabled={hasNothingToTransfer}
                            onClick={onTransfer}
                            type='secondary dark primary'
                        >
                            <div className='gap-spacing-xs flex w-full items-center'>
                                <TransferIcon
                                    color={
                                        hasNothingToTransfer ? 'var(--colors-text-disable)' : 'var(--colors-foreground-secondary)'
                                    }
                                    size={13}
                                />
                                <span
                                    className={`typo-small-semi ${
                                        hasNothingToTransfer ? 'text-colors-text-disable' : 'text-colors-foreground-secondary'
                                    }`}
                                >
                                    {wordings?.transfer}
                                </span>
                            </div>
                        </Button>
                    )}

                    <Button
                        ariaLabel='button-share-nft'
                        customHeight='h-[40px]'
                        customWidth='w-[85px]'
                        onClick={onClickShare}
                        type='secondary dark primary'
                    >
                        <div className='gap-spacing-xs flex w-full items-center'>
                            <ShareIcon color='var(--colors-component-buttons-secondary-foreground)' size={13} />
                            <span className='typo-small-semi text-colors-foreground-secondary'>{wordings?.share}</span>
                        </div>
                    </Button>
                </div>
            </div>
            <div className='typo-h3-semi text-colors-text-primary w-full truncate'>{nftName}</div>
            {ownerBy && (
                <div className='flex gap-1'>
                    <span className=' typo-body2-reg text-colors-text-primary'>{wordings?.ownerBy}</span>
                    <Link className='typo-body2-reg text-colors-text-brand' href={'/profile/' + ownerBy}>
                        {hideText(ownerBy)}
                    </Link>
                </div>
            )}
        </div>
    )
}

export default ProfileHeader

import { faChevronDown } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import { useMemo, useState } from 'react'

import useClickOutside from '../../../hooks/useClickOutside'
import { hideText } from '../../../helpers/hideText'
import { Avatar, IAvatarProps } from '../../atoms/Avatar'
import { CopyIcon } from '../../atoms/Icons/CopyIcon'
import DropdownListItem from '../../molecules/DropdownListItem/DropdownListItem'

export interface IUserMenuProps {
    width?: string
    children?: JSX.Element | string
    onClickMyNFT: () => void
    onDisconnect: () => void
    onCopy: (text: string) => void

    walletAddress: string
    tokenUrlImage?: IAvatarProps['src']
    tokenUrlVideo?: IAvatarProps['src']
    wordings: {
        copy: string
        disconnect: string
        myNft: string
    }
}

const UserMenu = (props: IUserMenuProps) => {
    const { width, children, onClickMyNFT, onDisconnect, onCopy, tokenUrlImage, tokenUrlVideo, walletAddress, wordings } = props
    const [open, setOpen] = useState(false)

    const handleClickMenu = () => {
        setOpen((prevValue) => !prevValue)
    }

    const avatarType = useMemo(() => {
        if (tokenUrlImage) return 'IMAGE'
        else if (tokenUrlVideo) return 'VIDEO'
        return 'IDENTICON'
    }, [tokenUrlImage, tokenUrlVideo])

    const avatarSrc = useMemo(() => {
        if (tokenUrlImage) return tokenUrlImage
        else if (tokenUrlVideo) return tokenUrlVideo
        return walletAddress
    }, [walletAddress, tokenUrlImage, tokenUrlVideo])

    const handleClickDisconnect = () => {
        onDisconnect()
        setOpen(false)
    }

    const handleClickOutside = () => {
        setOpen(false)
    }

    const userMenuRef = useClickOutside<HTMLDivElement>({ handler: handleClickOutside, isEnabled: open })
    return (
        <div className={`relative ${width ? width : `w-full`} h-max`} ref={userMenuRef}>
            {/* desktop menu: button control */}
            <div
                className={`hidden h-[44px] w-full min-w-[218px] cursor-pointer flex-row items-center justify-between rounded-radius-4xl border border-colors-border-primary bg-colors-component-buttons-primary-foreground px-spacing-xl py-spacing-md desktop:flex`}
                onClick={handleClickMenu}
            >
                <div className='flex h-max w-max flex-row gap-spacing-md'>
                    <Avatar circle size={24} src={avatarSrc} type={avatarType} />
                    <p className='typo-body2-med text-colors-component-buttons-tertiary-foreground'>
                        {hideText(walletAddress)}
                    </p>
                </div>
                <div className={`transition-all ${open ? `rotate-180` : ``}`}>
                    <FontAwesomeIcon className='h-[16px] w-[16px] text-colors-foreground-tertiary' icon={faChevronDown} />
                </div>
            </div>

            {/* desktop menu: menu */}
            <div
                className={`${
                    open ? `block` : `hidden`
                } absolute left-0 top-[60px] h-max w-full min-w-[218px] rounded-radius-md border border-solid border-colors-border-primary bg-colors-background-primary p-spacing-md shadow-shadow-sm`}
            >
                {children ? (
                    children
                ) : (
                    <div className='flex h-max w-full flex-col gap-spacing-md'>
                        <div
                            className='flex h-[40px] w-full cursor-pointer flex-row items-center justify-between rounded-md bg-colors-background-primary p-spacing-md hover:bg-colors-background-secondary'
                            onClick={() => onCopy(walletAddress)}
                        >
                            <div className='flex h-max w-max flex-row gap-2'>
                                <Avatar circle size={24} src={avatarSrc} type={avatarType} />
                                <p className='typo-body3-med text-colors-text-brand'>{hideText(walletAddress)}</p>
                            </div>
                            <CopyIcon color='var(--colors-foreground-tertiary)' size={16} />
                        </div>
                        <Link aria-label='my-nft-page' href={'/profile/' + walletAddress}>
                            <DropdownListItem
                                wordings={{
                                    label: wordings.myNft,
                                }}
                            />
                        </Link>
                        <DropdownListItem
                            onClick={handleClickDisconnect}
                            wordings={{
                                label: wordings.disconnect,
                            }}
                        />
                    </div>
                )}
            </div>

            {/* mobile and tablet menu */}
            <div className='flex w-full flex-col items-start justify-start gap-2 desktop:hidden'>
                <div className='flex items-center justify-start gap-2'>
                    <Avatar circle size={40} src={avatarSrc} type={avatarType} />
                    <p className='typo-body3-semi text-colors-text-primary'>{hideText(walletAddress)}</p>
                    <div
                        className='ml-1 cursor-pointer rounded-lg border border-colors-border-primary p-2'
                        onClick={() => onCopy(walletAddress)}
                    >
                        <CopyIcon color='var(--colors-text-primary)' size={16} />
                    </div>
                </div>
                <Link aria-label='my-nft-page' href={'/profile/' + walletAddress} onClick={() => onClickMyNFT()}>
                    <div className='flex w-full cursor-pointer items-center justify-start px-4 py-2'>
                        <p className='typo-body2-med text-colors-text-primary'>{wordings.myNft}</p>
                    </div>
                </Link>
                <div className='h-[1px] w-full bg-colors-border-primary' />
                <button
                    className='flex w-full cursor-pointer items-center justify-start px-4 py-2'
                    onClick={handleClickDisconnect}
                >
                    <p className='typo-body2-med text-colors-text-primary'>{wordings.disconnect}</p>
                </button>
            </div>
        </div>
    )
}

export default UserMenu

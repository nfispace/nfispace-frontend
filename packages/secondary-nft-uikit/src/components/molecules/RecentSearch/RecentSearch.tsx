import { faClose } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import { AvatarWithLabel } from '../AvatarWithLabel'

export interface IRecentSearch {
    id?: string
    index: number
    link: string
    name?: string
    src?: string
    type: 'COLLECTION' | 'NFT' | 'ACCOUNT'
    srcType: 'IMAGE' | 'VIDEO' | 'IDENTICON'
    isVerify?: boolean
    onRemoveRecent?: (index: number) => void
    onClickRecently?: () => void
}

const RecentSearch = ({ index, link, name, src, srcType, isVerify, onRemoveRecent, onClickRecently }: IRecentSearch) => {
    const [removeClass, setRemoveClass] = useState('opacity-0')
    useEffect(() => {
        setTimeout(() => {
            setRemoveClass('opacity-100')
        }, 500)
    }, [])

    return (
        <Link
            className={`flex w-full ${
                removeClass ?? ''
            } cursor-pointer items-center justify-between rounded-xl p-2 transition duration-200 ease-in-out hover:bg-colors-background-primary hover:text-colors-text-secondary`}
            href={link}
            key={`recently-search-${index}`}
            onClick={onClickRecently}
        >
            <AvatarWithLabel
                circle={false}
                isVerify={isVerify}
                key={`img-avatar-label-${index}`}
                label={name}
                link={link}
                linkClass='min-w-0'
                overrideLabelClass='truncate typo-body2-med gap-2 text-colors-text-primary flex flex-row'
                radius='rounded-radius-sm'
                size={40}
                spacingClass='gap-spacing-xl min-w-0'
                src={src}
                type={srcType}
            />
            <button
                className='h-[40px] cursor-pointer pl-2'
                onClick={(e) => {
                    e.preventDefault()
                    e.stopPropagation()
                    setRemoveClass('opacity-0')
                    setTimeout(() => {
                        onRemoveRecent?.(index)
                        setRemoveClass('opacity-100')
                    }, 300)
                }}
            >
                <FontAwesomeIcon
                    className='text-colors-foreground-tertiary'
                    fontWeight={900}
                    height={16}
                    icon={faClose}
                    width={16}
                />
            </button>
        </Link>
    )
}

export default RecentSearch

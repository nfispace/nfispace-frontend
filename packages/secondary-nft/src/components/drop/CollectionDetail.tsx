/* eslint-disable import/no-named-as-default */
import Link from 'next/link'

import DiscordIcon from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/DiscordIcon/DiscordIcon'
import FacebookIcon from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/FacebookIcon/FacebookIcon'
import InstagramIcon from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/InstagramIcon/InstagramIcon'
import ThreadsIcon from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ThreadsIcon/ThreadsIcon'
import WebIcon2 from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/WebIcon2/WebIcon2'
import XIcon from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/XIcon/XIcon'
import ImageTransform from '@marketplace/secondary-nft-uikit/src/helpers/imageTransformation'
export interface ICollectionDetailProps {
    wordings: {
        title: string
        description: string
    }
    socials?: Record<string, string>
    srcBg: string
}

const ALL_SOCIAL_KEYS = ['discord', 'facebook', 'instagram', 'threads', 'x', 'website'] as const
type SocialKey = (typeof ALL_SOCIAL_KEYS)[number]

const SocialIcon = ({ socialKey, size, color }: { socialKey: SocialKey; size: number; color: string }) => {
    const matchedLink = ALL_SOCIAL_KEYS?.find((el) => el === socialKey)
    if (matchedLink) {
        if (socialKey === 'discord') {
            return (
                <>
                    <DiscordIcon color={color} size={size} />
                    <span className='sr-only'>Discord page</span>
                </>
            )
        }

        if (socialKey === 'facebook') {
            return (
                <>
                    <FacebookIcon color={color} size={size} />
                    <span className='sr-only'>Facebook page</span>
                </>
            )
        }

        if (socialKey === 'instagram') {
            return (
                <>
                    <InstagramIcon color={color} size={size} />
                    <span className='sr-only'>Instagram page</span>
                </>
            )
        }

        if (socialKey === 'threads') {
            return (
                <>
                    <ThreadsIcon color={color} size={size} />
                    <span className='sr-only'>Threads page</span>
                </>
            )
        }

        if (socialKey === 'x') {
            return (
                <>
                    <XIcon color={color} size={size} />
                    <span className='sr-only'>X page</span>
                </>
            )
        }

        if (socialKey === 'website') {
            return (
                <>
                    <WebIcon2 color={color} size={size} />
                    <span className='sr-only'>Website</span>
                </>
            )
        }
    }
    return <></>
}

const CollectionDetail = (props: ICollectionDetailProps) => {
    const { wordings, srcBg, socials } = props
    return (
        <div className='mobile:py-8 tablet:py-6 relative flex h-[400px] w-full items-end gap-2.5 py-12'>
            <div className='mobile:-left-4 tablet:-left-6 absolute -left-12 top-0 z-0 h-full w-screen max-w-[1920px] overflow-hidden'>
                <ImageTransform alt={''} className='object-cover' fill height={400} quality={90} src={srcBg} width={1920} />
            </div>
            <div className='mobile:-left-4 tablet:-left-6 absolute -left-12 top-0 z-0 h-full w-screen max-w-[1920px] bg-[linear-gradient(180deg,_#0C0E0C_0%,_rgba(0,0,0,0)_259.12%)]'></div>

            <div className='gap-spacing-2xl z-10 flex h-max w-full max-w-[867px] flex-col'>
                <div className='gap-spacing-lg flex h-max w-full flex-col'>
                    <p className='typo-h3-semi mobile:typo-h4-semi text-white'>{wordings?.title}</p>
                    <p className='typo-body3-reg mobile:typo-small-reg text-white'>{wordings?.description}</p>
                </div>
                <div className='flex gap-4'>
                    {}
                    {Object.entries(socials)?.map((social, i) => {
                        // social[0] is key, and social[1] is value
                        const socialKey = social?.[0] as SocialKey
                        const socialVal = social?.[1]
                        return (
                            <Link
                                className='mobile:border-colors-foreground-secondary border-colors-text-primary flex h-8 w-8 items-center justify-center rounded-full border text-[#424242] hover:text-gray-900'
                                href={socialVal || ''}
                                key={`${socialKey}-${i}`}
                                target='_blank'
                            >
                                <SocialIcon
                                    color='var(--colors-foreground-secondary)'
                                    size={20}
                                    socialKey={socialKey as SocialKey}
                                />
                            </Link>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default CollectionDetail

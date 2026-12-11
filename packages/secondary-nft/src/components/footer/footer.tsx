import useTranslation from 'next-translate/useTranslation'
import Link from 'next/link'

import { DiscordIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/DiscordIcon/DiscordIcon'
import { TwitterIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/TwitterIcon/TwitterIcon'

const Footer = () => {
    const { t } = useTranslation()

    const discordUrl = 'https://discord.gg/uB6XEaygS2'
    const xUrl = 'https://x.com/nfispace'

    const footerMenus = [
        {
            id: '1',
            name: t('secondary:FOOTER_OUR_SERVICE'),
            path: '',
            condition: false,
            pages: [
                {
                    id: '1-1',
                    name: t('secondary:HOMEPAGE'),
                    path: '/',
                    condition: false
                },
                {
                    id: '1-2',
                    name: t('secondary:EXPLORE_COLLECTIONS'),
                    path: '/explore',
                    condition: false
                }
            ]
        },
        {
            id: '2',
            name: t('secondary:FOOTER_ABOUT'),
            path: '',
            condition: false,
            pages: [
                {
                    id: '2-1',
                    name: t('secondary:FOOTER_TOS'),
                    path: '/terms',
                    condition: false
                },
                {
                    id: '2-2',
                    name: t('secondary:FOOTER_PRIVACY'),
                    path: '/privacy-notice',
                    condition: false
                },
                {
                    id: '2-3',
                    name: t('secondary:FOOTER_COOKIES_POLICY'),
                    path: '/cookies-policy',
                    condition: false
                }
            ]
        }
    ]

    return (
        <footer
            className={`border-colors-border-primary bg-colors-background-primary mobile:py-6 mobile:px-4 mobile:gap-6 tablet:px-6 tablet:pt-8 tablet:gap-8 desktop:px-spacing-7xl desktop:pt-spacing-7xl desktop:items-center flex w-full flex-col  border-t`}
        >
            <div className='mobile:flex desktop:grid desktop:flex-row desktop:gap-14 desktop:pb-14 desktop:min-w-[849px] desktop:w-full desktop:max-w-[1132px] desktop:grid-cols-3 hidden w-full flex-col gap-8'>
                {footerMenus?.map((footerMenu, index) => {
                    return (
                        <div className='flex h-max w-full flex-col gap-2' key={`footer-left-menu-${index}`}>
                            <div className='typo-h4-semi text-colors-text-primary'>{footerMenu?.name}</div>
                            <ul className='typo-body3-reg text-colors-text-primary flex flex-col gap-2'>
                                {footerMenu?.pages?.map((page, pageIndex) => {
                                    return (
                                        <li key={`footer-left-menu-li-${index}-${pageIndex}`}>
                                            <Link
                                                className='hover:text-green-600 hover:underline'
                                                href={`${page?.path}`}
                                                target='_blank'
                                            >
                                                {page?.name}
                                            </Link>
                                        </li>
                                    )
                                })}
                            </ul>
                        </div>
                    )
                })}
                <div>
                    <div className='text-colors-text-primary typo-h4-semi mb-2'>{t('secondary:FOOTER_COMMUNITY')}</div>
                    <div className='flex gap-2'>
                        <Link
                            className='mobile:border-colors-foreground-secondary border-colors-border-primary flex h-10 w-10 items-center justify-center rounded-full border text-[#424242] hover:text-gray-900'
                            href={xUrl}
                            target='_blank'
                        >
                            <TwitterIcon color='var(--colors-foreground-secondary)' size={24} />
                            <span className='sr-only'>Twitter[X]</span>
                        </Link>
                        <Link
                            className='mobile:border-colors-foreground-secondary border-colors-border-primary flex h-10 w-10 items-center justify-center rounded-full border text-[#424242] hover:text-gray-900'
                            href={discordUrl}
                            target='_blank'
                        >
                            <DiscordIcon
                                color='var(--colors-foreground-secondary)'
                                size={24}
                                style={{
                                    borderColor: 'var(--colors-border-primary)'
                                }}
                            />
                            <span className='sr-only'>Discord page</span>
                        </Link>
                    </div>
                </div>
            </div>
            <div className='tablet:flex hidden w-full gap-12'>
                <div className='flex flex-1 flex-col gap-4'>
                    {footerMenus?.map((footerMenu, index) => {
                        if (index === 0) {
                            return (
                                <div className='flex h-max w-full flex-col gap-2' key={`footer-left-menu-${index}`}>
                                    <div className='typo-h4-semi text-colors-text-primary'>{footerMenu?.name}</div>
                                    <ul className='typo-body3-reg text-colors-text-primary flex flex-col gap-2'>
                                        {footerMenu?.pages?.map((page, pageIndex) => {
                                            return (
                                                <li key={`footer-left-menu-li-${index}-${pageIndex}`}>
                                                    <Link
                                                        className='hover:text-green-600 hover:underline'
                                                        href={`${page?.path}`}
                                                        target='_blank'
                                                    >
                                                        {page?.name}
                                                    </Link>
                                                </li>
                                            )
                                        })}
                                    </ul>
                                </div>
                            )
                        }
                    })}
                    <div className='h-[124px]'>
                        <div className='text-colors-text-primary typo-h4-semi mb-2'>{t('secondary:FOOTER_COMMUNITY')}</div>
                        <div className='flex gap-2'>
                            <Link
                                className='mobile:border-colors-foreground-secondary border-colors-border-primary flex h-10 w-10 items-center justify-center rounded-full border text-[#424242] hover:text-gray-900'
                                href={xUrl}
                                target='_blank'
                            >
                                <TwitterIcon color='var(--colors-foreground-secondary)' size={24} />
                                <span className='sr-only'>Twitter[X]</span>
                            </Link>
                            <Link
                                className='mobile:border-colors-foreground-secondary border-colors-border-primary flex h-10 w-10 items-center justify-center rounded-full border text-[#424242] hover:text-gray-900'
                                href={discordUrl}
                                target='_blank'
                            >
                                <DiscordIcon
                                    color='var(--colors-foreground-secondary)'
                                    size={24}
                                    style={{
                                        borderColor: 'var(--colors-border-primary)'
                                    }}
                                />
                                <span className='sr-only'>Discord page</span>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className='flex-1'>
                    {footerMenus?.map((footerMenu, index) => {
                        if (index === 1) {
                            return (
                                <div className='flex h-max w-full flex-col gap-2' key={`footer-left-menu-${index}`}>
                                    <div className='typo-h4-semi text-colors-text-primary'>{footerMenu?.name}</div>
                                    <ul className='typo-body3-reg text-colors-text-primary flex flex-col gap-2'>
                                        {footerMenu?.pages?.map((page, pageIndex) => {
                                            return (
                                                <li key={`footer-left-menu-li-${index}-${pageIndex}`}>
                                                    <Link
                                                        className='hover:text-green-600 hover:underline'
                                                        href={`${page?.path}`}
                                                        target='_blank'
                                                    >
                                                        {page?.name}
                                                    </Link>
                                                </li>
                                            )
                                        })}
                                    </ul>
                                </div>
                            )
                        }
                    })}
                </div>
            </div>
            {/* 148 px comes from padding outside (64px) plus padding inside (10px) both sides */}
            {/* In some cases like tablet and mobile, negative margin left is required to center */}
            <div className='border-colors-border-primary tablet:py-4 tablet:px-[10px] desktop:py-[21px] desktop:px-[10px] mobile:w-[calc(100%+32px)]  mobile:ml-[-16px] tablet:w-[calc(100%+48px)] tablet:ml-[-24px] flex w-[calc(100%+148px)] flex-col border-t pt-6'>
                <span className='mobile:text-wrap font-fontfamilies-base tablet:typo-body2-reg desktop:typo-body2-reg text-colors-text-primary tablet:text-colors-text-secondary desktop:text-colors-text-secondary whitespace-nowrap text-center text-[14px] font-normal leading-6'>
                    © {new Date().getFullYear()} NFI Technology Limited. All rights reserved.
                </span>
            </div>
        </footer>
    )
}

export default Footer

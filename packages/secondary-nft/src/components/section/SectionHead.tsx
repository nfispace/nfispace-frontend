import Head from 'next/head'
import { useRouter } from 'next/router'

import { CDN_ENDPOINT, DEFAULT_OG_IMAGE } from '@constants/api'
import { CHAIN_NAME } from '@constants/chain'
import { env } from '@lib/env'

interface ISectionHead {
    title?: string
    description?: string
    og?: {
        image: string
    }
    twitter?: {
        image: string
        card?: string
    }
    keywords?: string
}

const SITE_URL = env.SITE_URL ?? ''
const DEFAULT_TITLE = `NFISpace, the secondary NFT marketplace on ${CHAIN_NAME}`
const DEFAULT_DESCRIPTION = `NFISpace is a secondary NFT marketplace to buy, sell, and trade NFTs on ${CHAIN_NAME}.`

/** Crawlers need absolute URLs; CDN_ENDPOINT is a same-origin path by default. */
const absolute = (url: string) => (url.startsWith('/') ? `${SITE_URL}${url}` : url)

/** Social preview images go through the backend image CDN so they are resized and cached. */
const cdnImage = (src: string, height: number) =>
    absolute(`${CDN_ENDPOINT}/image/width=600,height=${height},format=png,quality=75/${absolute(src)}`)

const SectionHead = ({ title, description, og, twitter, keywords }: ISectionHead) => {
    const { asPath } = useRouter()

    const pageTitle = title || DEFAULT_TITLE
    const pageDescription = description || DEFAULT_DESCRIPTION
    const pageUrl = `${SITE_URL}${asPath.split(/[?#]/)[0]}`
    const ogImage = cdnImage(og?.image || DEFAULT_OG_IMAGE, 315)
    const twitterImage = cdnImage(twitter?.image || DEFAULT_OG_IMAGE, 335)

    return (
        <Head>
            <title>{pageTitle}</title>
            <meta content={pageDescription} name='description' />
            {keywords && <meta content={keywords} name='keywords' />}

            {/* Search engines */}
            <meta content={pageTitle} itemProp='name' />
            <meta content={pageDescription} itemProp='description' />
            <meta content={ogImage} itemProp='image' />

            {/* Open Graph */}
            <meta content={pageUrl} property='og:url' />
            <meta content='website' property='og:type' />
            <meta content={pageTitle} property='og:title' />
            <meta content={pageDescription} property='og:description' />
            <meta content={ogImage} property='og:image' />
            <meta content='600' property='og:image:width' />
            <meta content='315' property='og:image:height' />

            {/* Twitter */}
            <meta content={twitter?.card || 'summary_large_image'} name='twitter:card' />
            <meta content={pageTitle} name='twitter:title' />
            <meta content={pageDescription} name='twitter:description' />
            <meta content={twitterImage} name='twitter:image' />

            <link href={pageUrl} rel='canonical' />
        </Head>
    )
}

export default SectionHead

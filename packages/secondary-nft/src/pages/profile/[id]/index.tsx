import { GetServerSideProps } from 'next'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router'
import { useEffect, useMemo, useState } from 'react'
import { useSelector } from 'react-redux'

import SectionHead from '@components/section/SectionHead'
import { DEFAULT_OG_IMAGE_WIDE } from '@constants/api'
import { isBurnAddress } from '@helpers/is-burn-address'
import useAddToast from '@hooks/useAddToast'
import useDidMountEffect from '@hooks/useDidMountEffect'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'

const ShareModal = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/ShareModal/ShareModal'), {
    ssr: false
})
const Layout = dynamic(() => import('@components/Layout'))
const ProfileMetaData = dynamic(() => import('@components/profile/ProfileMetaData'))
const ButtonGroup = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/ButtonGroup/ButtonGroup'))
const CollectionProfileTab = dynamic(() => import('@components/profile/CollectionProfileTab'), { ssr: false })
const OfferProfileTab = dynamic(() => import('@components/profile/OfferProfileTab'), { ssr: false })
const ActivityTab = dynamic(() => import('@components/profile/ActivityTab'), { ssr: false })

type TMetaData = {
    walletAddress: string
    profileImage: string
}

interface IProfilePageProps {
    metadata: TMetaData
    url: string
}

const ProfilePage = (props: IProfilePageProps) => {
    const { url, metadata } = props
    const router = useRouter()
    const { t } = useTranslation()
    const addToast = useAddToast()
    const { walletAddress, loginType, isLoggedIn, isLoading, profileImage } = useSelector(appSelectorAuthenicationData)

    const OWNER_TABS = [
        { name: t('secondary:COMMON_COLLECTION'), key: 'collection' },
        { name: t('secondary:COMMON_OFFER'), key: 'offer' },
        { name: t('secondary:COMMON_ACTIVITY'), key: 'activity' }
    ]

    const NOT_OWNER_TABS = [
        { name: t('secondary:COMMON_COLLECTION'), key: 'collection' },
        { name: t('secondary:COMMON_ACTIVITY'), key: 'activity' }
    ]

    // set default value
    const QUERY_TAB = String(router?.query?.tab || 'collection')
    const QUERY_PAGE = Number(router?.query?.page || 1)
    const QUERY_TYPE = String(router?.query?.type || 'nft')
    const QUERY_SORT = String(router?.query?.sort || 'desc') as 'desc' | 'asc'
    const QUERY_ORDER_BY = String(router?.query?.order_by || 'received') as 'created_at' | 'price' | 'best_offer' | 'received'
    const QUERY_STATUS = String(router?.query?.status || 'all')
    const QUERY_NAME = String(router?.query?.name || '')
    const [activeTab, setActiveTab] = useState<{ key: string }>({ key: QUERY_TAB })
    const [isShare, setShare] = useState<boolean>()

    const isOwner = useMemo(() => {
        if (walletAddress?.toLowerCase() === metadata?.walletAddress?.toLowerCase() && isLoggedIn) {
            return true
        } else {
            return false
        }
    }, [walletAddress, loginType, isLoggedIn, metadata?.walletAddress, profileImage])

    const handleChangeTab = (e: { name: string; key: string }) => {
        let query = {
            tab: e?.key,
            page: 1 // set default to page : 1 for change tab on page only
        }

        router.push(
            {
                pathname: `/profile/${metadata.walletAddress}`,
                query
            },
            undefined,
            { shallow: true }
        )
        e && setActiveTab({ key: e?.key })
    }

    const handleCopy = async () => {
        addToast({
            context: t('secondary:COMMON_COPIED') + ' ' + url,
            type: 'success'
        })

        setShare(false)
    }

    useDidMountEffect(() => {
        // Noted : prevent user from accessing offer tab if not owner
        if (QUERY_TAB === 'offer' && walletAddress?.toLowerCase() !== metadata?.walletAddress?.toLowerCase()) {
            router.push(`/profile/${metadata.walletAddress}`, undefined, { shallow: false })
            setActiveTab({ key: 'collection' })
        }
    }, [isOwner])

    // Handle case clicked back (history) on browser
    useEffect(() => {
        if (QUERY_TAB !== activeTab?.key) {
            setActiveTab({ key: QUERY_TAB })
        }
    }, [QUERY_TAB])

    //Note : set meta tag
    const metaTag = {
        title: 'My NFTs - Track Your Digital Collection & Activity | NFISpace',
        description: `Manage and monitor your NFT collection, view transaction history, listing, buy, offers, transfer. Stay updated with your NFT activity.`,
        image: DEFAULT_OG_IMAGE_WIDE
    }

    return (
        <>
            <SectionHead description={metaTag?.description} og={{ image: metaTag?.image }} title={metaTag?.title} />
            <ShareModal
                onClose={() => {
                    setShare(false)
                }}
                onCopy={handleCopy}
                text={url}
                title={t('secondary:COMMON_SHARE')}
                visible={isShare}
                wordings={{
                    buttonText: t('secondary:COMMON_COPY')
                }}
            >
                <></>
            </ShareModal>

            <Layout className={'mobile:pl-4 tablet:pl-6'}>
                <div className='flex h-full w-full flex-col'>
                    <ProfileMetaData
                        address={metadata?.walletAddress}
                        isLoading={isLoading}
                        onClickShare={() => setShare(true)}
                        profileImage={
                            isOwner && profileImage
                                ? profileImage // from auth redux
                                : metadata?.profileImage
                                ? metadata?.profileImage
                                : metadata?.walletAddress?.toLowerCase()
                        }
                        profileType={isOwner && profileImage ? 'IMAGE' : metadata?.profileImage ? 'IMAGE' : 'IDENTICON'}
                        wordings={{
                            walletAddress: t('secondary:COMMON_WALLET_ADDRESS'),
                            share: t('secondary:COMMON_SHARE'),
                            copy: t('secondary:COMMON_COPIED')
                        }}
                    />
                    <ButtonGroup
                        activeTab={activeTab?.key}
                        onChange={(e) => handleChangeTab(e)}
                        tabs={isOwner ? OWNER_TABS : NOT_OWNER_TABS}
                        tabsWidthClassName='mobile:min-w-[80px] mobile:w-full mobile:max-w-[122px] w-[150px]'
                        type='TAB'
                    />
                    <div className='mt-6 h-max w-full'>
                        {(activeTab?.key === 'collection' || router?.query?.tab === undefined) && (
                            <CollectionProfileTab
                                address={metadata?.walletAddress}
                                eventType={QUERY_STATUS}
                                isOwner={isOwner}
                                orderBy={QUERY_ORDER_BY}
                                page={QUERY_PAGE}
                                searchText={QUERY_NAME}
                                sort={QUERY_SORT}
                            />
                        )}
                        {activeTab?.key === 'offer' && !isLoading && (
                            <OfferProfileTab
                                address={metadata.walletAddress}
                                loginType={loginType}
                                page={QUERY_PAGE}
                                type={QUERY_TYPE}
                            />
                        )}
                        {activeTab?.key === 'activity' && (
                            <ActivityTab
                                address={metadata.walletAddress}
                                eventType={QUERY_STATUS}
                                ownerAddress={walletAddress}
                                page={QUERY_PAGE}
                                searchText={QUERY_NAME}
                            />
                        )}
                    </div>
                </div>
            </Layout>
        </>
    )
}


export const getServerSideProps: GetServerSideProps = async (props) => {
    const { params, resolvedUrl, req } = props
    const origin = req?.headers?.host
    const walletAddress = params?.id as string

    // prevent user access '0x0000000000000000000000000000000000000000' address
    if (isBurnAddress(walletAddress)) {
        return {
            notFound: true
        }
    }

    const profileImage = ''
    const metadata = { walletAddress, profileImage }

    try {
        return {
            props: {
                url: origin + resolvedUrl,
                metadata
            }
        }
    } catch (error) {
        return {
            notFound: true
        }
    }
}

export default ProfilePage

import useTranslation from 'next-translate/useTranslation'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'

import { IMyOfferPayload, IOfferReceivedPayload, useMyOffers, useReceivedOffers } from '@hooks/swr-api/offerApi'
import { LoginTypeEnum } from '@utils/get-login-info'

export const PROFILE_OFFER_PAGE_SIZE = 10

interface IOfferTab {
    key: string
    name: string
}

interface IOfferFilter {
    /** 'nft' lists offers the user made; 'offer' lists offers the user received */
    type: string
    page: number
}

interface IUseProfileOffersProps {
    address: string
    page?: number
    type?: string
    loginType?: LoginTypeEnum
}

const buildOfferParams = (loginType: LoginTypeEnum, page: number): IMyOfferPayload & IOfferReceivedPayload => ({
    wallet_type: loginType?.toLowerCase(),
    limit: PROFILE_OFFER_PAGE_SIZE,
    order_by: 'created_at',
    page,
    sort: 'desc'
})

/**
 * Offers made and offers received by the logged-in user, with the active tab and page kept in the URL.
 */
const useProfileOffers = ({ address, page, type, loginType }: IUseProfileOffersProps) => {
    const router = useRouter()
    const { t } = useTranslation()

    const offerTabs: IOfferTab[] = [
        { name: t('secondary:OFFER_NFT_OFFER'), key: 'nft' },
        { name: t('secondary:OFFER_OFFER_RECEIVED'), key: 'offer' }
    ]

    const [filter, setFilter] = useState<IOfferFilter>({
        type: type || offerTabs[0].key,
        page: page || 1
    })

    const [myOfferParams, setMyOfferParams] = useState<IMyOfferPayload>(buildOfferParams(loginType, page))
    const [receivedOfferParams, setReceivedOfferParams] = useState<IOfferReceivedPayload>(buildOfferParams(loginType, page))

    useEffect(() => {
        if (type === 'nft') setMyOfferParams(buildOfferParams(loginType, page))
        if (type === 'offer') setReceivedOfferParams(buildOfferParams(loginType, page))
    }, [address, page, loginType, type])

    const myOffers = useMyOffers(myOfferParams)
    const receivedOffers = useReceivedOffers(receivedOfferParams)

    const replaceQuery = (query: { tab: 'offer'; page: number; type: string }) => {
        router.replace({ pathname: `/profile/${address}`, query }, undefined, { shallow: true })
    }

    const changeTab = (tab: IOfferTab) => {
        setFilter({ ...filter, type: tab.key })
        replaceQuery({ tab: 'offer', page: 1, type: tab.key })
    }

    const changePage = (nextPage: number) => {
        setFilter({ ...filter, page: nextPage })
        replaceQuery({ tab: 'offer', page: nextPage, type: filter?.type })
    }

    return {
        offerTabs,
        filter,
        myOffers,
        receivedOffers,
        changeTab,
        changePage
    }
}

export default useProfileOffers

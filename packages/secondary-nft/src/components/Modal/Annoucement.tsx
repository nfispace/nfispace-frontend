import dayjs from 'dayjs'
import kebabCase from 'lodash/kebabCase'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import React, { useEffect, useMemo, useState } from 'react'

import { useAnnouncements } from '@hooks/swr-api/anouncementApi'
import { AnnouncementsServiceGetAnnouncementsResponse } from '@services/secondary/data-contracts'

const AnnouncementModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/AnnouncementModal/AnnouncementModal')
)

interface IAnnoucement extends AnnouncementsServiceGetAnnouncementsResponse {
    isShow?: boolean
}
interface IAnnouncementsProps {
    // announcementList?: IAnnoucement[]
    locale?: string
}

const AnnoucementModal = ({ locale }: IAnnouncementsProps) => {
    const { t } = useTranslation()
    const [visiblesList, setVisibleList] = useState<IAnnoucement[]>()
    const [orderAnnouncement, setOrderAnnouncement] = useState<number>(0)

    const { data: announcementList } = useAnnouncements(locale)

    const handleList = (announcements: AnnouncementsServiceGetAnnouncementsResponse[]) => {
        const list = announcements?.map((e) => {
            // TO DO: Remove ID
            const id = e?.id || kebabCase(e?.title)
            const isShow = localStorage.getItem(`announce-${id}`)
            if (isShow) {
                setOrderAnnouncement((prev) => prev + 1)
            }
            return {
                ...e,
                // TO DO: Remove ID
                id,
                isShow: isShow ? false : true
            }
        })
        setVisibleList(list)
    }

    const switchAnnouncement = () => {
        if (orderAnnouncement !== visiblesList?.length - 1) {
            setOrderAnnouncement((prevOrder) => prevOrder + 1)
        }
    }

    useEffect(() => {
        if (announcementList?.length > 0 && !visiblesList) {
            handleList(announcementList)
        }
    }, [announcementList])

    const RenderAnnouncement = useMemo(() => {
        if (visiblesList?.length > 0 && visiblesList?.[orderAnnouncement]?.isShow) {
            return (
                <AnnouncementModal
                    description={visiblesList[orderAnnouncement]?.description}
                    id={visiblesList[orderAnnouncement]?.id}
                    image={visiblesList[orderAnnouncement]?.image}
                    key={`announcement-modal-${orderAnnouncement}`}
                    link={visiblesList[orderAnnouncement]?.button_link}
                    name={visiblesList[orderAnnouncement]?.head_description}
                    onClose={() => {
                        let vs = [...visiblesList]
                        vs[orderAnnouncement] = {
                            ...vs[orderAnnouncement],
                            isShow: false
                        }
                        setVisibleList(vs)
                        switchAnnouncement()
                    }}
                    onCloseAnnouncement={(checked, modalId) => {
                        let vs = [...visiblesList]
                        vs[orderAnnouncement] = {
                            ...vs[orderAnnouncement],
                            isShow: false
                        }
                        if (checked) {
                            localStorage.setItem(`announce-${modalId}`, dayjs().format('YYYY-MM-DDTHH:mm:ssZ'))
                        }
                        setVisibleList(vs)
                        switchAnnouncement()
                    }}
                    title={visiblesList[orderAnnouncement]?.title}
                    visible={visiblesList[orderAnnouncement]?.isShow}
                    wordings={{
                        buttonText: visiblesList[orderAnnouncement]?.button_name,
                        checkBlockText: t('secondary:COMMON_ANNOUNCEMENT_DONT_SHOW_AGAIN')
                    }}
                />
            )
        }
    }, [visiblesList, orderAnnouncement])

    return RenderAnnouncement
}

export default React.memo(AnnoucementModal)

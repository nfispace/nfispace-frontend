import useSWR from 'swr'

import { AnnouncementApiAPIGetAnnouncementsResponse } from '@services/secondary/data-contracts'
import { api } from '@lib/api'

/** Announcements in the given language (sent as the `language` header). */
export const useAnnouncements = (language: string | undefined) =>
    useSWR(['/announcement', language] as const, ([path, lang]) =>
        api
            .get<AnnouncementApiAPIGetAnnouncementsResponse>(path, { auth: false, headers: { language: lang } })
            .then((data) => data?.items)
    )

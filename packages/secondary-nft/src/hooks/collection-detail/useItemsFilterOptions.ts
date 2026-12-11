import useTranslation from 'next-translate/useTranslation'
import { useMemo } from 'react'

import { type ISortItem } from '@components/profile/SidebarFilter'
import { type IFilterOption } from '@components/collection-detail/types'

/** Status and sort options of the collection items tab. The first entry of each is the default. */
export const useItemsFilterOptions = () => {
    const { t } = useTranslation()

    return useMemo(() => {
        const statusList: IFilterOption[] = [
            { key: 'all', name: t('secondary:FILTER_ALL') },
            { key: 'list', name: t('secondary:FILTER_LISTED') },
            { key: 'offer', name: t('secondary:FILTER_OFFERS') }
        ]
        const sortList: ISortItem[] = [
            { key: 'low_to_high', name: t('secondary:SORT_LOW_HIGH'), checked: true },
            { key: 'high_to_low', name: t('secondary:SORT_HIGH_LOW'), checked: false },
            { key: 'recently_list', name: t('secondary:SORT_RECENTLY_LISTED'), checked: false },
            { key: 'best_offer', name: t('secondary:SORT_BEST_OFFER'), checked: false }
        ]
        return { statusList, sortList }
    }, [t])
}

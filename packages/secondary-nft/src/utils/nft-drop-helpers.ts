import orderBy from 'lodash/orderBy'

import { NftDropServiceEventRoundResponse } from '@services/secondary/data-contracts'

export const formatDropEventRound = (data: NftDropServiceEventRoundResponse[]) => {
    const sortedDropEventRound = orderBy(data, 'start_time', 'asc')
    const formattedEndTime = sortedDropEventRound?.map((val, i, el) => {
        let endTime = val?.end_time
        let hasEndTime = true
        if (!val?.end_time) {
            if (i !== el?.length - 1) {
                endTime = el?.[i + 1]?.start_time
                hasEndTime = false
            }
        }
        return {
            ...val,
            end_time: endTime,
            has_end_time: hasEndTime
        }
    })

    return formattedEndTime
}

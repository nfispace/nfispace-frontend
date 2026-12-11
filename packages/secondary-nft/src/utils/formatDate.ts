import dayjs from 'dayjs'

const DEFAULT_FORMAT = 'D/MM/YYYY HH:mm'
const DEFAULT_ADD = 0
export const formatDate = (date: number | Date, customFormat: string = DEFAULT_FORMAT, customAdd: number = DEFAULT_ADD) => {
    // If date provided is in unix format (in seconds)
    if (typeof date === 'number') {
        return dayjs.unix(date).add(customAdd, 'day').format(customFormat)
    } else {
        // If date provided is in Date type
        return dayjs(date).add(customAdd, 'day').format(customFormat)
    }
}

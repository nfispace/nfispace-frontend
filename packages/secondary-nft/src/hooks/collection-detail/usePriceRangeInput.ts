import { useEffect, useState } from 'react'

import { type IPrice } from '@components/collection-detail/types'

const NUMBER_PATTERN = /^\d+(\.\d*)?$/
const MAX_PRICE_CORRECTION_DELAY_MS = 1200

/**
 * Min/max price inputs. Only numeric input is accepted, and once the reader stops typing,
 * a max below the min is raised to the min.
 */
export const usePriceRangeInput = (price: IPrice, onPriceChange?: (price: IPrice) => void) => {
    const [debounceMaxValue, setDebounceMaxValue] = useState<number>()

    const handlePrice = (value: string, type: 'min' | 'max') => {
        if (!NUMBER_PATTERN.test(value)) return

        const next = { ...price, [type]: value }
        onPriceChange?.(next)
        if (type === 'max') {
            setDebounceMaxValue(Number(next.max))
        }
    }

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            if (price?.max && Number(price?.max) < Number(price?.min) && price?.min) {
                handlePrice(`${price?.min}`, 'max')
            }
        }, MAX_PRICE_CORRECTION_DELAY_MS)

        return () => clearTimeout(timeoutId)
    }, [debounceMaxValue, price])

    return handlePrice
}

import dynamic from 'next/dynamic'
import { useCallback } from 'react'

import Tooltip from '@marketplace/secondary-nft-uikit/src/components/atoms/Tooltip/Tooltip'

import useEstimateMultiCurrency from '@hooks/useEstimateMultiCurrency'

const TooltipIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/TooltipIcon/TooltipIcon'))

interface IEstimatePriceProps {
    price: number
    symbol: string
    currencyLabel?: string
    tooltip: string
}

/** "≈ 12.34 USD" next to a price, with an explanatory tooltip. Renders nothing without a rate. */
const EstimatePrice = ({ price, symbol, currencyLabel, tooltip }: IEstimatePriceProps) => {
    const { convertCurrencyToUSD } = useEstimateMultiCurrency()

    // Keeps the tooltip on screen when it would overflow the right edge of the viewport
    const tooltipRef = useCallback((container: HTMLDivElement | null) => {
        if (!container) return

        const { x, width } = container.getBoundingClientRect()
        if (x + width <= window.innerWidth) return

        container.style.maxWidth = '200px'
        container.style.transform = `translateY(-50%)`
        container.style.right = '25px'
        container.style.top = '50%'

        const arrow = container?.children?.[1] as HTMLDivElement
        if (arrow) {
            arrow.style.right = '3px'
            arrow.style.top = '50%'
            arrow.style.transform = `translateY(-50%)`
            arrow.style.rotate = '45deg'
        }
    }, [])

    const estPrice = convertCurrencyToUSD(price, symbol)

    if (price === 0 || price === undefined || !symbol || !estPrice) {
        return null
    }

    return (
        <>
            <span className='text-colors-text-secondary typo-h4-reg'>
                {estPrice.includes('<') ? estPrice : `≈ ${estPrice} `}
                {currencyLabel}
            </span>
            <Tooltip containerClassName='mobile:max-w-[250px]' content={tooltip} key={`estimate-tooltip`} ref={tooltipRef}>
                <TooltipIcon color='var(--colors-text-secondary)' size={16} />
            </Tooltip>
        </>
    )
}

export default EstimatePrice

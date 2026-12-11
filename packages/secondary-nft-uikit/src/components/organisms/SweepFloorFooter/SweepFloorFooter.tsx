/* eslint-disable @typescript-eslint/no-unused-vars */
import { useEffect, useState } from 'react'

import Button from '../../atoms/Button/Button'
import { ISweepDropdown, SweepDropdown } from '../../molecules/SweepDropdown/SweepDropdown'
import { SweepSlide } from '../../molecules/SweepSlide/SweepSlide'

export interface ISweepFloorFooterProps {
    maxNFTListing: number
    wordings: {
        sweep: string
        buyFloor: string
        buy: string
        items: string
        changeCurrency: string
        item: string
    }
    currencyDropdownProps: Omit<ISweepDropdown, 'wordings' | 'enabled'>
    totalPrice?: number

    onAmountChange: (amount: number) => void
    onClickBuyFloor: () => void
    isFilterOpen: boolean
    sweepAmount: number
}

export const SweepFloorFooter = (props: ISweepFloorFooterProps) => {
    const {
        maxNFTListing,
        wordings,
        currencyDropdownProps,
        onAmountChange,
        onClickBuyFloor,
        totalPrice,
        isFilterOpen,
        sweepAmount,
    } = props
    const [numberSweep, setNumberSweep] = useState(sweepAmount || 0)

    useEffect(() => {
        setNumberSweep(sweepAmount)
    }, [sweepAmount])

    const [enabled, setEnabled] = useState(false)

    const onChangeValue = (newValue: number) => {
        if (newValue >= 0 && newValue <= maxNFTListing) {
            setNumberSweep(newValue)
        }
    }
    const increaseNumber = () => {
        if (numberSweep < maxNFTListing && numberSweep >= 0) {
            setNumberSweep((prevNumber) => prevNumber + 1)
            onAmountChange(numberSweep + 1)
        }
    }

    const decreaseNumber = () => {
        if (numberSweep > 0) {
            setNumberSweep((prevNumber) => prevNumber - 1)
            onAmountChange(numberSweep - 1)
        }
    }

    useEffect(() => {
        // Check if the nft on the page has items listing
        if (maxNFTListing > 0) {
            setEnabled(true)
        } else {
            setEnabled(false)
        }
        setNumberSweep(0)
    }, [maxNFTListing, currencyDropdownProps?.selectedCurrency, currencyDropdownProps?.currencyList])

    return (
        <div
            className={`${
                isFilterOpen && `mobile:hidden tablet:hidden`
            } fixed bottom-0 z-[99] flex h-[72px] w-full justify-between bg-[#1B1C1BCC] px-12 py-4 backdrop-blur-[32px] mobile:h-[124px] mobile:flex-col mobile:gap-spacing-lg mobile:p-spacing-xl tablet:px-spacing-3xl`}
        >
            <div className='flex h-10  w-max flex-row items-center gap-spacing-md mobile:w-full'>
                <p className='typo-body2-semi hidden text-colors-text-primary desktop:block'>{wordings?.sweep}</p>
                <SweepSlide
                    enabled={enabled}
                    maxProgress={maxNFTListing}
                    numberSweep={numberSweep}
                    onDecreaseNumber={decreaseNumber}
                    onIncreaseNumber={increaseNumber}
                    onProgressChange={(total: number) => {
                        onChangeValue(total)
                        onAmountChange(total)
                    }}
                />
                <SweepDropdown
                    {...currencyDropdownProps}
                    enabled={enabled}
                    wordings={{ changeCurrency: wordings?.changeCurrency }}
                />
            </div>
            <div className='flex items-center justify-center gap-4'>
                {numberSweep > 0 && totalPrice && (
                    <p className='typo-body2-semi block text-colors-text-primary tablet:typo-body3-semi mobile:hidden'>
                        {totalPrice} {currencyDropdownProps?.selectedCurrency}
                    </p>
                )}
                <Button
                    className='!px-spacing-6xl disabled:!bg-[#515151]'
                    customHeight='h-10'
                    customWidth='w-max tablet:w-[160px] mobile:w-full'
                    dataTestID={{ button: 'button-sweep-floor' }}
                    disabled={!enabled}
                    onClick={onClickBuyFloor}
                    type='primary'
                >
                    <p
                        className={`${
                            enabled ? `text-colors-text-on-brand` : `text-colors-text-disable`
                        } typo-body2-semi tablet:typo-body3-semi`}
                    >
                        {numberSweep > 0
                            ? wordings?.buy + ' ' + numberSweep + ' ' + (numberSweep > 1 ? wordings?.items : wordings?.item)
                            : wordings?.buyFloor}
                    </p>
                </Button>
            </div>
        </div>
    )
}

export default SweepFloorFooter

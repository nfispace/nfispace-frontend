import { faCheck, faCoins } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import useClickOutside from '../../../hooks/useClickOutside'
import { ChevronUpIcon } from '../../atoms/Icons/ChevronUpIcon'

export interface ICurrency {
    id: string
    icon: string
    symbol: string
}
export interface ISweepDropdown {
    currencyList: ICurrency[]
    onSelectCurrency: (currency: ICurrency) => void
    wordings: {
        changeCurrency: string
    }
    selectedCurrency?: string
    enabled?: boolean
}

export const SweepDropdown = (props: ISweepDropdown) => {
    const { currencyList, wordings, onSelectCurrency, selectedCurrency, enabled } = props

    const [isOpen, setIsOpen] = useState(false)
    const [activeCurrency, setActiveCurrency] = useState<ICurrency>()

    const changeCurrency = (currency: ICurrency) => {
        setActiveCurrency(currency)
        onSelectCurrency(currency)
        setIsOpen(false)
    }

    const handleClickOutside = () => {
        setIsOpen(false)
    }

    useEffect(() => {
        if (selectedCurrency && selectedCurrency !== activeCurrency?.symbol) {
            const foundCurrency = currencyList?.find((c) => c.symbol === selectedCurrency)
            setActiveCurrency(foundCurrency)
        }
    }, [selectedCurrency, currencyList])

    const divRef = useClickOutside<HTMLDivElement>({ handler: handleClickOutside, isEnabled: isOpen })

    return (
        <div className='relative w-max' ref={divRef}>
            <button
                className={`${
                    !enabled && `pointer-events-none`
                } flex h-10 w-max flex-row items-center justify-center gap-spacing-md rounded-3xl border border-colors-border-primary bg-[#1B1C1B] px-4 py-2`}
                onClick={() => {
                    if (enabled) {
                        setIsOpen((prev) => !prev)
                    }
                }}
            >
                <FontAwesomeIcon
                    className={`hidden h-4 w-4 ${
                        enabled ? `text-colors-foreground-secondary` : `text-colors-foreground-disabled`
                    } desktop:block`}
                    fontWeight={900}
                    icon={faCoins}
                />
                <p
                    className={`${
                        enabled ? `text-colors-text-primary` : `text-colors-text-disable`
                    } typo-body2-med hidden  desktop:block`}
                >
                    {wordings?.changeCurrency}
                </p>
                <div className='hidden h-6 border-l-[1px] border-gray-700 desktop:block'></div>
                {activeCurrency && (
                    <div className='flex flex-row items-center justify-center gap-spacing-md'>
                        {/* The icon is optional. It used to reach next/image
                            either empty or as the literal "undefined?v=1",
                            and next/image answers a src it cannot parse by
                            throwing rather than by rendering nothing — so one
                            currency with no image took the whole collection
                            page down. Guarded the way SidebarFilter and
                            InputWithDropDown already guard theirs. */}
                        {!!activeCurrency?.icon?.trim() && (
                            <Image
                                alt='currency-image'
                                className={`${enabled ? `opacity-100` : `opacity-50`} rounded-full`}
                                height={16}
                                key={activeCurrency.icon}
                                src={activeCurrency.icon.trim()}
                                width={16}
                            />
                        )}
                        <p
                            className={`${
                                enabled ? `text-colors-text-secondary` : `text-colors-text-disable`
                            } typo-body2-reg  mobile:typo-body3-reg tablet:typo-body3-reg`}
                        >
                            {activeCurrency?.symbol}
                        </p>
                    </div>
                )}
                <div className={`block transition-all duration-[400ms] desktop:hidden ${isOpen ? `rotate-180` : `rotate-0`} `}>
                    <ChevronUpIcon color='var(--colors-foreground-secondary)' size={14} />
                </div>
            </button>
            {isOpen && (
                <div className='absolute bottom-12 flex h-max w-[263px] flex-col gap-2.5 rounded-radius-xl bg-colors-background-tertiary px-spacing-md py-spacing-lg mobile:right-0 tablet:left-0 desktop:left-0'>
                    {currencyList?.map((currency: { id: string; icon: string; symbol: string }) => {
                        return (
                            <div
                                className={`flex h-12 w-full cursor-pointer flex-row items-center justify-between rounded-radius-lg px-spacing-md py-spacing-lg ${
                                    activeCurrency?.id === currency?.id ? `bg-[#00B3590A]` : ``
                                }`}
                                key={currency?.id}
                                onClick={() => changeCurrency(currency)}
                            >
                                <div className='flex flex-row gap-2'>
                                    {!!currency?.icon?.trim() && (
                                        <Image
                                            alt='currency-image'
                                            className='rounded-full'
                                            height={24}
                                            src={currency.icon.trim()}
                                            width={24}
                                        />
                                    )}
                                    <p className='typo-body2-med text-colors-text-primary'>{currency?.symbol}</p>
                                </div>
                                {activeCurrency?.id === currency?.id && (
                                    <FontAwesomeIcon className={`h-2.5 w-3 text-[#00CC66]`} fontWeight={900} icon={faCheck} />
                                )}
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    )
}

export default SweepDropdown

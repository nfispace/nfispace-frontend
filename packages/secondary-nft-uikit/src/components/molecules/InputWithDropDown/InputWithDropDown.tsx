import React, { useEffect, useState } from 'react'

import { CurrencyApiResponseCurrency } from '@marketplace/secondary-nft/src/services/secondary/data-contracts'

import ImageTransform from '../../../helpers/imageTransformation'
import { ChevronDownIcon } from '../../atoms/Icons/ChevronDownIcon'

export interface IItemList {
    id: string
    name: string
    symbol: string
    address: string
    icon: JSX.Element
}

export interface IInputWithDropDownProps {
    placeholder: string
    disabled?: boolean
    defaultValue?: string
    className?: string
    withEstimatePrice?: boolean
    estimatePrice?: {
        price?: string
        currency?: string
    }
    withDropdown?: boolean
    defaultDropdownValue?: CurrencyApiResponseCurrency
    dropDownlist?: CurrencyApiResponseCurrency[]
    regExp?: RegExp
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
    onChangeDropdown?: (value: CurrencyApiResponseCurrency) => void
    dataTestID?: {
        input?: string
        optionDropDown?: string
        dropdownItem?: string
    }
    optionTextClassName?: string
    visible?: boolean
}

const InputWithDropDown = (props: IInputWithDropDownProps) => {
    const {
        dropDownlist,
        defaultValue,
        defaultDropdownValue,
        placeholder,
        withDropdown,
        withEstimatePrice,
        estimatePrice,
        className,
        onChangeDropdown,
        onChange,
        disabled,
        regExp,
        dataTestID,
        optionTextClassName = '',
        visible,
    } = props

    const [value, setValue] = useState<string>('')
    const [dropdownValue, setDropdownValue] = useState<CurrencyApiResponseCurrency>()
    const [showDropdown, setShowDropdown] = useState(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange && onChange(e)
        setValue(e?.target?.value)
    }

    const handleSelectDropdown = (e: CurrencyApiResponseCurrency) => {
        setDropdownValue(e)
        onChangeDropdown && onChangeDropdown(e)
    }

    const handleBlur = () => {
        if (value) {
            setValue((prevValue) => Number(prevValue).toString())
        }
    }

    useEffect(() => {
        setValue(defaultValue || '')
    }, [defaultValue])

    useEffect(() => {
        setDropdownValue(defaultDropdownValue)
    }, [defaultDropdownValue])

    useEffect(() => {
        if (!visible) {
            setShowDropdown(false)
        }
    }, [visible])

    return (
        <div className='relative h-max w-full mobile:h-[72px]'>
            <div className='flex h-max w-full'>
                <div className='relative flex w-full items-center justify-start'>
                    <input
                        className={`${
                            className ??
                            `w-full border-b border-l border-t ${
                                !withDropdown ? 'rounded-full border-r' : 'rounded-l-full'
                            } border-colors-border-tertiary focus:border-colors-border-brand-solid focus:shadow-focus-ring-ring-brand`
                        } typo-body3-reg bg-colors-background-tertiary px-4 py-2 text-colors-text-primary outline-none placeholder:text-colors-text-secondary disabled:border-colors-border-disable disabled:bg-colors-background-disable disabled:text-colors-text-disable`}
                        data-testid={dataTestID?.input}
                        disabled={disabled}
                        onBlur={handleBlur}
                        onChange={(e) => {
                            if ((regExp && e?.target?.value.match(regExp as RegExp)) || !e?.target?.value) {
                                handleChange(e)
                            }
                        }}
                        placeholder={placeholder}
                        type={'text'}
                        value={value}
                    />

                    {withEstimatePrice && (
                        <div className='absolute right-0 hidden px-6 text-center tablet:block desktop:block'>
                            <p className='typo-body3-reg text-colors-text-secondary'>
                                {estimatePrice?.price?.includes('<') ? ' ' : '≈ '}
                                {estimatePrice?.price ? estimatePrice?.price : 0} {estimatePrice?.currency}
                            </p>
                        </div>
                    )}
                </div>
                {withDropdown && (
                    <div
                        className={`relative flex rounded-r-full border border-colors-border-tertiary bg-colors-background-tertiary px-4 py-2`}
                        data-testid={dataTestID?.optionDropDown}
                        onClick={() => setShowDropdown(!showDropdown)}
                    >
                        <div className={`flex w-full cursor-pointer items-center justify-start gap-2 text-colors-text-primary `}>
                            {dropdownValue?.currency_image && (
                                <div className='h-[30px] w-[30px]'>
                                    <ImageTransform
                                        alt={`currency-${dropdownValue?.name}-icon`}
                                        height={30}
                                        priority
                                        quality={100}
                                        src={dropdownValue?.currency_image}
                                        unoptimized={true}
                                        width={30}
                                    />
                                </div>
                            )}
                            {dropdownValue?.symbol ? <p className='typo-body3-reg'>{dropdownValue?.symbol}</p> : ''}
                            <div className={`transform duration-300 ${showDropdown ? `rotate-180` : ``}`}>
                                {<ChevronDownIcon color='var(--colors-foreground-secondary)' size={15} />}
                            </div>
                        </div>
                        <div
                            className={`absolute left-0 top-14 z-10 w-full overflow-hidden rounded-radius-md border border-colors-border-tertiary bg-colors-background-tertiary transition-all duration-300 ease-out ${
                                showDropdown ? 'opacity-100' : 'pointer-events-none opacity-0'
                            }`}
                        >
                            {dropDownlist &&
                                dropDownlist?.map((e) => (
                                    <div
                                        className={`flex w-full cursor-pointer items-center justify-start gap-2 px-4 py-2 text-colors-text-secondary hover:bg-colors-background-primary`}
                                        data-testid={`${dataTestID?.dropdownItem}-${e.id}`}
                                        key={`${e.id}`}
                                        onClick={() => handleSelectDropdown(e)}
                                    >
                                        {e?.currency_image && (
                                            <ImageTransform
                                                alt={`currency-${e?.name}-icon`}
                                                height={20}
                                                priority
                                                quality={100}
                                                src={e?.currency_image}
                                                unoptimized={true}
                                                width={20}
                                            />
                                        )}
                                        {e?.symbol ? <p className={optionTextClassName}>{e?.symbol}</p> : ''}
                                    </div>
                                ))}
                        </div>
                    </div>
                )}
            </div>
            {withEstimatePrice && (
                <div className='absolute right-0 pt-1 text-center tablet:hidden desktop:hidden'>
                    <p className='typo-body3-reg text-colors-text-secondary'>
                        ≈ {estimatePrice?.price} {estimatePrice?.currency}
                    </p>
                </div>
            )}
        </div>
    )
}

export default InputWithDropDown

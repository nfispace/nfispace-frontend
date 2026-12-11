import { faMinus, faPlus } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useEffect, useState } from 'react'

export interface IInputNumberProps {
    minValue: number
    maxValue: number
    widthClass?: string
    minusClass?: string
    plusClass?: string
    heightClass?: string
    defaultValue?: number
    enable?: boolean
    onChangeValue: (value: number) => void
    resetValue?: boolean
    typeColors?: 'primary' | 'secondary' | 'tertiary'
    regex?: RegExp
    isUseDebounce?: boolean
    dataTestID?: {
        increaseButton?: string
        decreaseButton?: string
        input?: string
    }
    iconColor?: {
        disable: string
        lessThanMax: string
        max: string
    }
}

const InputNumber = (props: IInputNumberProps) => {
    const {
        defaultValue,
        minusClass = 'left-6',
        plusClass = 'right-6',
        heightClass = 'h-[48px]',
        minValue = 1,
        maxValue = 999,
        onChangeValue,
        widthClass,
        enable = true,
        typeColors = 'primary',
        regex,
        isUseDebounce = true,
        dataTestID,
        iconColor = {
            disable: 'text-colors-text-disable',
            lessThanMax: 'text-colors-text-secondary',
            max: 'text-colors-foreground-tertiary',
        },
    } = props
    const [currentValue, setCurrentValue] = useState<number>(defaultValue || 1)

    const validateRegex = (value: string) => {
        if (value?.match(regex as RegExp)) {
            let newValue: number
            if (Number(value) < minValue) newValue = minValue
            if (Number(value) > maxValue && maxValue) newValue = maxValue
            else newValue = Number(value)
            setCurrentValue(newValue)
            onChangeValue && onChangeValue(newValue)
        }
    }

    useEffect(() => {
        if (isUseDebounce) {
            const timeout = setTimeout(() => {
                validateRegex(currentValue.toString())
            }, 2000)
            return () => {
                clearTimeout(timeout)
            }
        } else {
            validateRegex(currentValue.toString())
        }
    }, [currentValue, isUseDebounce])

    useEffect(() => {
        if (defaultValue) {
            let value = defaultValue
            if (defaultValue < minValue) {
                value = minValue
            } else if (defaultValue > maxValue) {
                value = maxValue
            } else {
                value = defaultValue
            }
            setCurrentValue(value)
        }
    }, [defaultValue])

    return (
        <div className={`relative flex items-center ${widthClass ? widthClass : 'w-[107px]'}`}>
            <button
                className={`absolute ${minusClass} flex h-[24px] w-[24px] items-center justify-center rounded-md text-[16px] ${
                    currentValue > 1 ? `` : `cursor-default`
                }`}
                data-input-counter-decrement='quantity-input'
                data-testid={dataTestID?.decreaseButton}
                disabled={!enable}
                id='decrement-button'
                onClick={() =>
                    setCurrentValue((e) => {
                        return e - 1 < minValue ? minValue : e - 1
                    })
                }
                type='button'
            >
                <FontAwesomeIcon
                    className={`w-[14px] ${
                        !enable ? iconColor?.disable : currentValue > 1 ? iconColor?.lessThanMax : iconColor?.max
                    }`}
                    icon={faMinus}
                />
            </button>

            <input
                aria-describedby='helper-text-explanation'
                className={`block ${heightClass} typo-body2-reg w-full rounded-radius-full border border-colors-border-primary text-center text-[16px] leading-6 text-colors-text-primary outline-none focus:border-colors-border-brand-solid focus:shadow-focus-ring-ring-brand
                ${
                    !enable
                        ? 'bg-colors-background-disable text-colors-text-disable'
                        : typeColors === 'primary'
                        ? 'bg-colors-background-primary'
                        : typeColors === 'secondary'
                        ? 'bg-colors-background-secondary'
                        : 'bg-colors-background-tertiary'
                } `}
                data-testid={dataTestID?.input}
                disabled={!enable}
                id='quantity-input'
                max={maxValue}
                min={minValue}
                onBlur={() => {
                    if (currentValue === 0) {
                        setCurrentValue(minValue)
                    }
                }}
                onChange={(e) => {
                    const value = e.target.value
                    if (!+value) {
                        setCurrentValue(0)
                        onChangeValue && onChangeValue(0)
                    } else {
                        validateRegex(value)
                    }
                }}
                pattern='(?=.*\d)'
                placeholder={maxValue?.toString()}
                required
                type='text'
                value={currentValue}
            />
            <button
                className={`absolute ${plusClass} flex h-[24px] w-[24px] items-center justify-center rounded-md text-[16px] ${
                    currentValue < maxValue ? `` : `cursor-default`
                }`}
                data-input-counter-increment='quantity-input'
                data-testid={dataTestID?.increaseButton}
                disabled={!enable}
                id='increment-button'
                onClick={() =>
                    setCurrentValue((e) => {
                        return e + 1 > maxValue ? maxValue : e + 1
                    })
                }
                type='button'
            >
                <FontAwesomeIcon
                    className={`w-[14px] ${
                        !enable ? iconColor?.disable : currentValue < maxValue ? iconColor?.lessThanMax : iconColor?.max
                    }`}
                    icon={faPlus}
                />
            </button>
        </div>
    )
}

export default InputNumber

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const CloseIcon = dynamic(() => import('../../atoms/Icons/CloseIcon/CloseIcon'))
const MagnifyingGlassIcon = dynamic(() => import('../../atoms/Icons/MagnifyingGlassIcon/MagnifyingGlassIcon'))
const TooltipIcon = dynamic(() => import('../../atoms/Icons/TooltipIcon/TooltipIcon'))

export interface IInputProps {
    type: string
    label?: string
    placeholder: string
    hint?: JSX.Element | string
    regex?: string
    disabled?: boolean
    defaultValue?: string
    className?: string
    dataTestID?: {
        input: string
        closeButton: string
        hint: string
    }
    onError?: () => void
    onClick?: () => void
    onClearSearch?: () => void
    /* onChange => return event from input */
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
    /* onChangeValue=> return value from validate */
    onChangeValue?: (str: string) => void
    onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void
}

const Input = (props: IInputProps) => {
    const {
        type,
        label,
        placeholder,
        hint,
        defaultValue,
        className,
        dataTestID,
        onChange,
        disabled,
        regex,
        onChangeValue,
        onClick,
        onKeyDown,
        onError,
        onClearSearch,
    } = props

    const [value, setValue] = useState<string>('')
    const [error, setError] = useState(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onChange && onChange(e)
        setValue(e?.target?.value)
    }

    const handleBlur = (event: any) => {
        if (event.target.validity.patternMismatch) {
            setError(true)
            onError && onError()
        }
    }

    useEffect(() => {
        onChangeValue && onChangeValue(value)
    }, [value])

    useEffect(() => {
        setValue(defaultValue || '')
    }, [defaultValue])

    return (
        <div className='flex h-max w-full flex-col gap-spacing-md'>
            {label && <div className='typo-body2-semi h-6 w-full text-colors-text-primary'>{label}</div>}
            <div className='relative flex w-full cursor-pointer gap-spacing-md'>
                {type === 'search' && (
                    <div className='absolute left-4 top-0 flex h-full w-4 items-center justify-center'>
                        <MagnifyingGlassIcon
                            color='var(--colors-foreground-secondary)'
                            data-testid='magnifying-glass-icon'
                            size={16}
                        />
                    </div>
                )}
                <input
                    className={`${
                        className
                            ? className
                            : error
                            ? `h-12 w-full border border-colors-border-error shadow-shadow-xs focus:shadow-focus-ring-ring-error `
                            : `h-12 w-full border border-colors-border-primary focus:border-colors-border-brand-solid focus:shadow-focus-ring-ring-brand `
                    } rounded-radius-full py-spacing-md outline-none disabled:border-colors-border-tertiary disabled:text-colors-text-disable ${
                        type === 'search' ? `pl-[40px] pr-[32px]` : `px-spacing-xl`
                    } typo-body2-reg z-0 bg-transparent text-colors-text-primary placeholder:text-colors-text-secondary focus:placeholder:text-[#7d7d7d]`}
                    data-testid={dataTestID?.input}
                    disabled={disabled}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    onClick={onClick}
                    onKeyDown={onKeyDown}
                    pattern={regex}
                    placeholder={placeholder}
                    type={type}
                    value={value}
                />
                {type === 'search' && value?.length > 0 && (
                    <button
                        className={`absolute right-4 top-0 z-10 flex h-full w-4 ${
                            disabled ? 'cursor-not-allowed' : 'cursor-pointer'
                        } items-center justify-center`}
                        data-testid={dataTestID?.closeButton}
                        onClick={() => {
                            if (!disabled) {
                                setValue('')
                                onClearSearch?.()
                            }
                        }}
                    >
                        <CloseIcon color='var(--colors-foreground-tertiary)' size={16} />
                    </button>
                )}
            </div>
            {hint && (
                <div className='flex h-5 w-full flex-row gap-spacing-xs' data-testid={dataTestID?.hint}>
                    <TooltipIcon color='#C8C8C8' size={20} />
                    <p className='typo-body3-reg text-colors-text-tertiary'>{hint}</p>
                </div>
            )}
        </div>
    )
}

export default Input

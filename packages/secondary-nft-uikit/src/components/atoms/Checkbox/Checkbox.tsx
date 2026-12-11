import { useMemo } from 'react'

import { CheckIcon } from '../Icons/CheckIcon'
import { MinusIcon } from '../Icons/MinusIcon'
export interface ICheckBox {
    children?: React.ReactNode
    disabled?: boolean
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
    checked?: boolean
    color?: string
    className?: string
    type: 'checkbox' | 'radio' | 'minus'
    size?: string
    dataTestID?: {
        checkbox?: string
    }
}

export const Checkbox = (props: ICheckBox) => {
    const { disabled = false, onChange, checked, color, type, size, dataTestID } = props

    const classChange = useMemo(() => {
        if (checked && disabled) {
            return `border border-colors-border-disabled bg-colors-background-disable`
        } else if (checked && !disabled) {
            return `bg-colors-foreground-brand-primary`
        } else if (!checked && disabled) {
            return `border border-colors-border-disabled bg-colors-background-disable`
        } else if (!checked && !disabled) {
            return `border border-colors-foreground-secondary`
        }
    }, [checked, disabled])

    const checkColor = useMemo(() => {
        if (checked && disabled) {
            return '#C8C8C8'
        } else if (checked && !disabled) {
            return 'var(--colors-foreground-secondary)'
        } else if (!checked && disabled) {
            return '#F7F7F7'
        } else if (!checked && !disabled) {
            return 'var(--colors-foreground-secondary)'
        }
    }, [checked, disabled])

    const RenderCheckBox = () => {
        switch (type) {
            case 'checkbox':
                return (
                    <label className={`relative flex w-fit cursor-pointer items-center justify-center`}>
                        <input
                            aria-checked='mixed'
                            checked={checked}
                            className={`${classChange} h-4 w-4 appearance-none rounded-radius-xs`}
                            data-testid={dataTestID?.checkbox}
                            disabled={disabled}
                            id={dataTestID?.checkbox + '-checkbox-custom'}
                            onChange={onChange}
                            style={{ color: color }}
                            type={'checkbox'}
                        />
                        <span className={`checkbox-black absolute opacity-0`}>
                            <CheckIcon color={checkColor} size={12} />
                        </span>
                    </label>
                )

            case 'radio':
                return (
                    <div className='relative flex w-fit cursor-pointer items-center justify-center'>
                        <input
                            aria-checked='mixed'
                            checked={checked}
                            className={`${classChange} ${size ? size : `h-4 w-4`} appearance-none rounded-full`}
                            data-testid={dataTestID?.checkbox}
                            disabled={disabled}
                            id={dataTestID?.checkbox + '-checkbox-custom'}
                            onChange={onChange}
                            style={{ color: color }}
                            type={'radio'}
                        />
                        <div
                            className={`checkbox-black absolute ${
                                size ? size : `h-4 w-4`
                            } flex items-center justify-center opacity-0`}
                        >
                            <div
                                className={`h-2 w-2 rounded-full`}
                                style={{
                                    backgroundColor: checkColor,
                                }}
                            />
                        </div>
                    </div>
                )

            case 'minus':
                return (
                    <label className={`relative flex w-fit cursor-pointer items-center justify-center`}>
                        <input
                            aria-checked='mixed'
                            checked={checked}
                            className={`${classChange} h-4 w-4 appearance-none rounded-radius-xs`}
                            data-testid={dataTestID?.checkbox}
                            disabled={disabled}
                            id={dataTestID?.checkbox + '-checkbox-custom'}
                            onChange={onChange}
                            style={{ color: color }}
                            type={'checkbox'}
                        />
                        <span className={`checkbox-black absolute opacity-0`}>
                            <MinusIcon color={checkColor} size={12} />
                        </span>
                    </label>
                )
        }
    }

    return <RenderCheckBox />
}

export default Checkbox

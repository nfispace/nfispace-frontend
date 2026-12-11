import { useEffect, useState } from 'react'

export interface IButtonProps {
    ariaLabel?: string
    buttonId?: string
    className?: string
    childrenClassName?: string
    type?:
        | 'primary'
        | 'secondary'
        | 'tertiry'
        | 'primary destructive'
        | 'secondary destructive'
        | 'secondary modal'
        | 'secondary foreground hover'
        | 'secondary dark primary'
    children?: JSX.Element | string
    onClick?: (e: React.MouseEvent) => void
    disabled?: boolean
    customHeight?: string
    customWidth?: string
    rounded?: string
    value?: string
    dataTestID?: {
        button?: string
    }
}

const Button = (props: IButtonProps) => {
    const {
        className,
        childrenClassName,
        type = 'primary',
        children,
        onClick = () => {},
        disabled = false,
        customHeight,
        customWidth,
        ariaLabel = 'btn',
        buttonId,
        value,
        rounded,
        dataTestID,
    } = props
    const [styleButton, setStyleButton] = useState<string>('')

    const filterColorByType = () => {
        switch (type) {
            case 'primary':
                return `bg-colors-component-buttons-primary-background text-colors-text-on-brand
                        hover:gradient-02 
                        disabled:bg-colors-background-disable disabled:text-colors-foreground-disabled`
            case 'secondary':
                return `border border-colors-component-buttons-secondary-border bg-colors-background-primary text-colors-component-buttons-secondary-foreground
                        hover:border-colors-component-buttons-secondary-border hover:bg-colors-background-secondary hover:text-colors-text-primary
                        disabled:border-colors-border-disabled disabled:bg-colors-background-disable disabled:text-colors-foreground-disabled`
            case 'secondary modal':
                return `border border-colors-component-buttons-secondary-border bg-colors-background-tertiary text-colors-component-buttons-secondary-foreground
                        hover:border-colors-component-buttons-secondary-border hover:bg-colors-foreground-primary hover:text-colors-component-buttons-secondary-foreground
                        disabled:border-colors-border-disabled disabled:bg-colors-background-disable disabled:text-colors-foreground-disabled`
            case 'secondary foreground hover':
                return `border border-colors-component-buttons-secondary-border bg-colors-component-buttons-secondary-foreground-hover text-colors-component-buttons-secondary-foreground
                        hover:border-colors-component-buttons-secondary-border hover:bg-colors-background-secondary hover:text-colors-text-primary
                        disabled:border-colors-border-disabled disabled:bg-colors-background-disable disabled:text-colors-foreground-disabled`
            case 'tertiry':
                return `border-2 bg-button-primart-fg border-colors-border-secondary text-colors-component-buttons-tertiary-foreground hover:text-colors-component-buttons-tertiary-foreground-hover hover:bg-colors-component-buttons-primary-foreground-hover`
            case 'primary destructive':
                return `bg-colors-component-buttons-primary-error-background hover:bg-colors-component-buttons-primary-error-background-hover disabled:bg-colors-background-disable text-colors-component-buttons-primary-error-foreground hover:text-colors-component-buttons-primary-error-foreground-hover disabled:text-colors-foreground-disabled`
            case 'secondary destructive':
                return `border border-colors-border-primary bg-colors-background-primary text-colors-component-buttons-secondary-error-foreground
                        hover:bg-colors-background-secondary
                        disabled:bg-colors-background-disable disabled:border-colors-border-disabled disabled:text-colors-foreground-disabled`
            case 'secondary dark primary':
                return 'bg-colors-background-secondary border-colors-border-primary border text-colors-component-buttons-secondary-error-foreground disabled:text-colors-border-primary'
            default:
                return ``
        }
    }

    useEffect(() => {
        if (type) {
            const customClass = filterColorByType()
            setStyleButton(customClass)
        }
    }, [type])

    return (
        <button
            aria-label={ariaLabel}
            className={`${customWidth ? customWidth : `w-full`} shadow-xs disabled:pointer-events-none ${
                customHeight ? customHeight : `h-12`
            } ${styleButton} typo-body2-semi flex cursor-pointer items-center justify-center gap-spacing-md ${
                rounded ? rounded : `rounded-radius-4xl`
            } px-spacing-xl py-spacing-md ${className} `}
            data-testid={dataTestID?.button}
            disabled={disabled}
            id={buttonId}
            onClick={onClick}
            value={value}
        >
            <div
                className={`flex items-center justify-center whitespace-nowrap ${childrenClassName}`}
                data-testid='div-inside-button'
            >
                {children}
            </div>
        </button>
    )
}

export default Button

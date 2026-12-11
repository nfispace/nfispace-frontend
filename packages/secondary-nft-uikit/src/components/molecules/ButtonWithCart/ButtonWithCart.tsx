import OptionButton, { IOptionButtonProps } from '../OptionButton/OptionButton'

export interface IButtonWithCartProps {
    ariaLabel?: string
    id?: string
    wordings: { label: string; cartDisabled: string; tooltip: string }
    onClick?: () => void
    disabled?: boolean
    customHeight?: string
    customWidth?: string
    disabledCart?: boolean
    onClickCart?: () => void
    cartButtonType?: IOptionButtonProps['type']
    dataTestID?: IOptionButtonProps['dataTestID']
}
const ButtonWithCart = (props: IButtonWithCartProps) => {
    const {
        onClick = () => {},
        disabled = false,
        customHeight,
        customWidth,
        ariaLabel = 'btn',
        id,
        wordings,
        disabledCart,
        onClickCart,
        cartButtonType,
        dataTestID,
    } = props

    return (
        <div
            aria-label={ariaLabel}
            className={`${customWidth ? customWidth : `w-[412px]`} ${
                customHeight ? customHeight : `h-12`
            } group relative flex rounded-radius-4xl ${disabled ? '' : 'hover:gradient-02'}`}
            data-testid='container-button-with-cart'
            id={id}
        >
            <button
                className={`relative flex h-full w-full items-center justify-center truncate rounded-radius-4xl px-spacing-xl py-spacing-md shadow-shadow-xs ${
                    disabled
                        ? 'cursor-not-allowed bg-colors-background-disable'
                        : 'bg-colors-component-buttons-primary-background group-hover:gradient-02'
                }`}
                disabled={disabled}
                onClick={onClick}
            >
                <span
                    className={`typo-body2-semi whitespace-nowrap ${
                        disabled ? 'text-colors-foreground-disabled' : 'text-colors-text-on-brand'
                    }`}
                >
                    {wordings.label}
                </span>
            </button>
            {cartButtonType !== 'none' && (
                <div className='absolute right-0 top-0 z-10 h-full rounded-r-radius-4xl'>
                    <OptionButton
                        dataTestID={dataTestID}
                        disabled={disabledCart}
                        onClick={() => {
                            onClickCart?.()
                        }}
                        size='lg'
                        type={cartButtonType || 'cart'}
                        wordings={{
                            tooltip: wordings?.tooltip,
                        }}
                    />
                </div>
            )}
        </div>
    )
}

export default ButtonWithCart

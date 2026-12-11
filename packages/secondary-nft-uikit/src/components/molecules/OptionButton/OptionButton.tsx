import { CartIcon } from '../../atoms/Icons/CartIcon'
import { CartRemoveIcon } from '../../atoms/Icons/CartRemoveIcon'
import { EllipsisIcon } from '../../atoms/Icons/EllipsisIcon'
import Tooltip from '../../atoms/Tooltip/Tooltip'

export interface IOptionButtonProps {
    type: 'cart' | 'ellipsis' | 'cartRemove' | 'none'
    size: 'sm' | 'lg'
    onClick: () => void
    disabled?: boolean
    wordings?: {
        tooltip: string
    }
    dataTestID?: {
        cartProfile?: string
    }
}

const OptionButton = (props: IOptionButtonProps) => {
    const { type, size = 'sm', onClick, disabled = false, wordings, dataTestID } = props
    return (
        <button
            className={`${
                size === 'sm' ? `h-11 w-12 rounded-br-radius-md` : `h-full w-[70px] rounded-r-radius-4xl`
            } border-colors-text-on-brandp-spacing-md flex items-center justify-center border-l`}
            data-testid={dataTestID?.cartProfile}
            disabled={disabled}
            onClick={(e) => {
                e.stopPropagation()
                e.preventDefault()
                onClick?.()
            }}
        >
            <div className='-translate-x-[1px] translate-y-[1px]'>
                {type === 'cart' && disabled && (
                    <Tooltip
                        containerClassName='max-w-[179px] !px-[12px]'
                        content={wordings?.tooltip || ''}
                        contentClassName={`!typo-small-med`}
                        key={`cart-disabled-tooltip`}
                    >
                        <div className='opacity-50'>
                            <CartIcon color='var(--colors-text-on-brand)' data-testid='cart-icon' />
                        </div>
                    </Tooltip>
                )}
                {type === 'cart' && !disabled && <CartIcon color='var(--colors-text-on-brand)' data-testid='cart-icon' />}
                {type === 'cartRemove' && <CartRemoveIcon size={24} />}
                {type === 'ellipsis' && (
                    <EllipsisIcon color='var(--colors-text-on-brand)' data-testid='ellipsis-icon' size={24} />
                )}
            </div>
        </button>
    )
}

export default OptionButton

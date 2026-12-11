import Image from 'next/image'

import { TokenSelectDropdown } from '@marketplace/secondary-nft-uikit/src/components/molecules/TokenSelectDropdown/TokenSelectDropdown'

import { NATIVE_SYMBOL, WRAPPED_NATIVE_SYMBOL } from '@constants/chain'

type TPaymentToken = string

const TOKEN_OPTIONS = [
    {
        key: NATIVE_SYMBOL,
        name: NATIVE_SYMBOL,
        icon: <Image alt='native-token-icon' height={20} loading='lazy' src='/token-icon/native.svg' width={20} />
    },
    {
        key: WRAPPED_NATIVE_SYMBOL,
        name: WRAPPED_NATIVE_SYMBOL,
        icon: <Image alt='wrapped-native-token-icon' height={20} loading='lazy' src='/token-icon/wrapped-native.svg' width={20} />
    }
]

interface IPaymentTokenDropdownProps {
    value: TPaymentToken
    onChange: (token: TPaymentToken) => void
    placement?: 'top' | 'bottom'
    /** trigger content rendered before the chevron (e.g. `6.8 WETH`) */
    label: React.ReactNode
}

const PaymentTokenDropdown = ({ value, onChange, placement, label }: IPaymentTokenDropdownProps) => {
    return (
        <TokenSelectDropdown
            dataTestID={{
                trigger: 'button-payment-token-dropdown',
                option: 'button-payment-token-option'
            }}
            label={label}
            onChange={(key) => onChange(key as TPaymentToken)}
            options={TOKEN_OPTIONS}
            placement={placement}
            value={value}
        />
    )
}

export default PaymentTokenDropdown

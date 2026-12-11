import { IconProps } from '../types/Icon.interface'

export const MinusIcon = (props: IconProps) => {
    const { size = 14, color } = props
    return (
        <svg
            data-testid='minus-icon'
            fill='none'
            height={size}
            viewBox='0 0 14 14'
            width={size}
            xmlns='http://www.w3.org/2000/svg'
        >
            <path d='M2.91669 7H11.0834' stroke={color} strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' />
        </svg>
    )
}

export default MinusIcon

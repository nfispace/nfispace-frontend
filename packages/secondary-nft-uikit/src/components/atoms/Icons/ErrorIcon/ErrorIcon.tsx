import { IconProps } from '../types/Icon.interface'

export const ErrorIcon = (props: IconProps) => {
    const { size = 20, color = '#EF4444' } = props
    return (
        <svg
            data-testid='error-icon'
            fill='none'
            height={size}
            viewBox='0 0 20 20'
            width={size}
            xmlns='http://www.w3.org/2000/svg'
        >
            <g clipPath='url(#clip0_25086_129576)'>
                <path
                    d='M9.99984 18.3332C14.6022 18.3332 18.3332 14.6022 18.3332 9.99984C18.3332 5.39746 14.6022 1.6665 9.99984 1.6665C5.39746 1.6665 1.6665 5.39746 1.6665 9.99984C1.6665 14.6022 5.39746 18.3332 9.99984 18.3332Z'
                    stroke={color}
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='1.5'
                />
                <path
                    d='M12.5 7.5L7.5 12.5M7.5 7.5L12.5 12.5'
                    stroke={color}
                    strokeLinecap='round'
                    strokeLinejoin='round'
                    strokeWidth='1.5'
                />
            </g>
            <defs>
                <clipPath id='clip0_25086_129576'>
                    <rect fill='white' height='20' width='20' />
                </clipPath>
            </defs>
        </svg>
    )
}

export default ErrorIcon

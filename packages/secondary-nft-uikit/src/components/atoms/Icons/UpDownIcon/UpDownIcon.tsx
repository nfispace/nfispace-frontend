import { IconProps } from '../types/Icon.interface'

export const UpDownIcon = (props: IconProps) => {
    const { size = 24, color = 'currentColor' } = props
    return (
        <svg
            data-testid='up-down-icon'
            fill='none'
            height={size}
            viewBox='0 0 16 16'
            width={size}
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M11.3333 12.6667L8.66667 10.1667M4.66667 10.1667V2.66667V10.1667ZM4.66667 2.66667L2 5.16667L4.66667 2.66667ZM4.66667 2.66667L7.33333 5.16667L4.66667 2.66667ZM11.3333 5.16667V12.6667V5.16667ZM11.3333 12.6667L14 10.1667L11.3333 12.6667Z'
                stroke={color}
                strokeLinecap='round'
                strokeLinejoin='round'
            />
        </svg>
    )
}

export default UpDownIcon

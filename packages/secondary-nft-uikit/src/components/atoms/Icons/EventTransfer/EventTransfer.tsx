import { IconProps } from '../types/Icon.interface'

export const EventTransfer = (props: IconProps) => {
    const { size = 16, color = '#1A1A1A' } = props
    return (
        <svg
            data-testid='event-transfer-icon'
            fill='none'
            height={size}
            viewBox='0 0 16 16'
            width={size}
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M11.3333 12.6667L8.66667 10.1667M4.66667 10.1667V2.66675V10.1667ZM4.66667 2.66675L2 5.16675L4.66667 2.66675ZM4.66667 2.66675L7.33333 5.16675L4.66667 2.66675ZM11.3333 5.16675V12.6667V5.16675ZM11.3333 12.6667L14 10.1667L11.3333 12.6667Z'
                stroke={color}
                strokeLinecap='round'
                strokeLinejoin='round'
            />
        </svg>
    )
}

export default EventTransfer

import { IconProps } from '../types/Icon.interface'

export const TrashCanCartIcon = (props: IconProps) => {
    const { style, size = 16, color = '#C8C8C8', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg
            data-testid='trash-can-icon'
            height={size}
            style={styledWrapper}
            width={size}
            {...otherProps}
            fill='none'
            viewBox='0 0 16 16'
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M6 2H10M6.66667 7V10.3333M9.33333 7V10.3333'
                stroke='#C8C8C8'
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='1.5'
            />
            <path
                d='M2 4H14M12.6667 4L12.1991 11.0129C12.129 12.065 12.0939 12.5911 11.8667 12.99C11.6666 13.3412 11.3648 13.6235 11.0011 13.7998C10.588 14 10.0607 14 9.00623 14H6.99377C5.93927 14 5.41202 14 4.99889 13.7998C4.63517 13.6235 4.33339 13.3412 4.13332 12.99C3.90607 12.5911 3.871 12.065 3.80086 11.0129L3.33333 4'
                stroke='#C8C8C8'
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='1.5'
            />
        </svg>
    )
}

export default TrashCanCartIcon

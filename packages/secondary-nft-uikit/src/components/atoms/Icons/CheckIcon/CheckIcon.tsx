import { IconProps } from '../types/Icon.interface'

export const CheckIcon = (props: IconProps) => {
    const { style, size = 24, color = '#000000', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg
            data-testid='check-icon'
            fill='none'
            style={styledWrapper}
            {...otherProps}
            height={size}
            viewBox='0 0 14 14'
            width={size}
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M11.6666 3.5L5.24998 9.91667L2.33331 7'
                stroke={color}
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
            />
        </svg>
    )
}

export default CheckIcon

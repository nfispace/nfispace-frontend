import { IconProps } from '../types/Icon.interface'

export const XIcon = (props: IconProps) => {
    const { style, size = 24, color = '#646464', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg
            data-testid='x-icon'
            fill='none'
            height={size}
            style={styledWrapper}
            viewBox='0 0 19 18'
            width={size}
            xmlns='http://www.w3.org/2000/svg'
            {...otherProps}
        >
            <path
                d='M14.2031 0.875H16.9609L10.9375 7.75781L18.0234 17.125H12.4766L8.12891 11.4453L3.16016 17.125H0.398438L6.83985 9.76172L0.046875 0.875H5.73437L9.66016 6.06641L14.2031 0.875ZM13.2344 15.4766H14.7617L4.90235 2.4375H3.26172L13.2344 15.4766Z'
                fill={color}
            />
        </svg>
    )
}

export default XIcon

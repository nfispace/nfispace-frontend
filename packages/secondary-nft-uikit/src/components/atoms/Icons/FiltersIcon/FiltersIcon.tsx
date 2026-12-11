import { IconProps } from '../types/Icon.interface'

export const FiltersIcon = (props: IconProps) => {
    const { style, size = 24, color = 'currentColor', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg
            data-testid='filter-icon'
            fill='none'
            height={size}
            style={styledWrapper}
            viewBox='0 0 24 24'
            width={size}
            {...otherProps}
            xmlns='http://www.w3.org/2000/svg'
        >
            <g clipPath='url(#clip0_1696_210)'>
                <path
                    clipRule='evenodd'
                    d='M11 8C11 8.82843 10.3284 9.5 9.5 9.5C8.67157 9.5 8 8.82843 8 8C8 7.17157 8.67157 6.5 9.5 6.5C10.3284 6.5 11 7.17157 11 8ZM12.8551 9C12.4248 10.4457 11.0855 11.5 9.5 11.5C7.91449 11.5 6.57521 10.4457 6.14494 9H4C3.44772 9 3 8.55228 3 8C3 7.44772 3.44772 7 4 7H6.14494C6.57521 5.55425 7.91449 4.5 9.5 4.5C11.0855 4.5 12.4248 5.55426 12.8551 7H20C20.5523 7 21 7.44772 21 8C21 8.55228 20.5523 9 20 9H12.8551Z'
                    fill={styledWrapper.color}
                    fillRule='evenodd'
                />
                <path
                    clipRule='evenodd'
                    d='M13 16C13 16.8284 13.6716 17.5 14.5 17.5C15.3284 17.5 16 16.8284 16 16C16 15.1716 15.3284 14.5 14.5 14.5C13.6716 14.5 13 15.1716 13 16ZM11.1449 17C11.5752 18.4457 12.9145 19.5 14.5 19.5C16.0855 19.5 17.4248 18.4457 17.8551 17H20C20.5523 17 21 16.5523 21 16C21 15.4477 20.5523 15 20 15H17.8551C17.4248 13.5543 16.0855 12.5 14.5 12.5C12.9145 12.5 11.5752 13.5543 11.1449 15H4C3.44772 15 3 15.4477 3 16C3 16.5523 3.44772 17 4 17H11.1449Z'
                    fill={styledWrapper.color}
                    fillRule='evenodd'
                />
            </g>
            <defs>
                <clipPath id='clip0_1696_210'>
                    <rect fill='white' height='24' width='24' />
                </clipPath>
            </defs>
        </svg>
    )
}

export default FiltersIcon

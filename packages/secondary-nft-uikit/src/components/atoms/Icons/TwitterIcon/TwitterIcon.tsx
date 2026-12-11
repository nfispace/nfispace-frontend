import { IconProps } from '../types/Icon.interface'

export const TwitterIcon = (props: IconProps) => {
    const { style, size = 24, color = '#646464', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg
            data-testid='twitter-icon'
            height={size}
            viewBox='0 0 16 16'
            width={size}
            {...otherProps}
            xmlns='http://www.w3.org/2000/svg'
        >
            <g clipPath='url(#clip0_10810_54967)'>
                <path
                    d='M12.025 2H14.1722L9.48225 7.08303L15 14H10.6801L7.2965 9.80414L3.42462 14H1.2765L6.29287 8.56276L1 2H5.43013L8.48825 5.83421L12.025 2ZM11.2725 12.7818H12.4625L4.78262 3.15448H3.50688L11.2725 12.7818Z'
                    fill={styledWrapper.color}
                />
            </g>
        </svg>
    )
}

export default TwitterIcon

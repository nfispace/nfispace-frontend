import { IconProps } from '../types/Icon.interface'
export interface ISortToggleIconProps extends IconProps {
    toggleColor?: string
    toggle?: boolean
    disabled?: boolean
}
export const SortToggleIcon = (props: ISortToggleIconProps) => {
    const { style, toggle, disabled = false, size = 24, color = '#000', toggleColor = '#C4C4C4', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg
            data-testid='sort-toggle-icon'
            style={styledWrapper}
            {...otherProps}
            fill='none'
            height={size}
            viewBox='0 0 24 24'
            width={size}
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M10 9L12 7L14 9'
                data-testid='line-1'
                stroke={disabled ? toggleColor : toggle ? toggleColor : color}
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
            />
            <path
                d='M10 15L12 17L14 15'
                data-testid='line-2'
                stroke={disabled ? toggleColor : toggle ? color : toggleColor}
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
            />
        </svg>
    )
}

export default SortToggleIcon

import { IconProps } from '../types/Icon.interface'

export const ArrowLeftIcon = (props: IconProps) => {
    const { style, size = 24, color = '#000000', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg
            data-testid='arrow-left-icon'
            fill='none'
            height={size}
            style={styledWrapper}
            {...otherProps}
            viewBox='0 0 24 24'
            width={size}
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M3.36719 10.6201C2.87891 11.1084 2.87891 11.9014 3.36719 12.3896L9.61719 18.6396C10.1055 19.1279 10.8984 19.1279 11.3867 18.6396C11.875 18.1514 11.875 17.3584 11.3867 16.8701L7.26562 12.7529H19.25C19.9414 12.7529 20.5 12.1943 20.5 11.5029C20.5 10.8115 19.9414 10.2529 19.25 10.2529H7.26953L11.3828 6.13574C11.8711 5.64746 11.8711 4.85449 11.3828 4.36621C10.8945 3.87793 10.1016 3.87793 9.61328 4.36621L3.36328 10.6162L3.36719 10.6201Z'
                fill={color}
            />
        </svg>
    )
}

export default ArrowLeftIcon

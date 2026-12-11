import { IconProps } from '../types/Icon.interface'

export const CardIcon = (props: IconProps) => {
    const { style, size = 24, color = '#646464', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg
            data-testid='card-icon'
            height={size}
            style={styledWrapper}
            width={size}
            {...otherProps}
            fill='none'
            viewBox='0 0 12 12'
            xmlns='http://www.w3.org/2000/svg'
        >
            <g clipPath='url(#clip0_1743_5396)'>
                <rect fill={styledWrapper.color} height='9' rx='1.5' width='6.5' x='0.719727' y='0.850098' />
                <path
                    clipRule='evenodd'
                    d='M6.55566 10.7503L7.86344 11.0953C8.66445 11.3067 9.48512 10.8286 9.69645 10.0276L11.227 4.2261C11.4383 3.42508 10.9603 2.60441 10.1593 2.39308L8.11965 1.85498V9.25031C8.11965 10.0787 7.44808 10.7503 6.61965 10.7503H6.55566Z'
                    fill={styledWrapper.color}
                    fillRule='evenodd'
                />
            </g>
            <defs>
                <clipPath id='clip0_1743_5396'>
                    <rect fill={styledWrapper.color} height={size} width={size} />
                </clipPath>
            </defs>
        </svg>
    )
}

export default CardIcon

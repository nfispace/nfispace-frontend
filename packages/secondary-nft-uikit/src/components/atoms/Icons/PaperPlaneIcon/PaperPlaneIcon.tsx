import { IconProps } from '../types/Icon.interface'

export const PaperPlaneIcon = (props: IconProps) => {
    const { style, size = 24, color = '#646464', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg
            data-testid='paper-plane-icon'
            style={styledWrapper}
            {...otherProps}
            fill='none'
            height={size}
            viewBox='0 0 24 20'
            width={size}
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M9.41718 13.181L9.02018 18.765C9.58818 18.765 9.83418 18.521 10.1292 18.228L12.7922 15.683L18.3102 19.724C19.3222 20.288 20.0352 19.991 20.3082 18.793L23.9302 1.82098L23.9312 1.81998C24.2522 0.323978 23.3902 -0.261022 22.4042 0.105978L1.11418 8.25698C-0.338822 8.82098 -0.316822 9.63098 0.867178 9.99798L6.31018 11.691L18.9532 3.77998C19.5482 3.38598 20.0892 3.60398 19.6442 3.99798L9.41718 13.181Z'
                fill={styledWrapper.color}
            />
        </svg>
    )
}

export default PaperPlaneIcon

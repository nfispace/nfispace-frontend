import React from 'react'

import { IconProps } from '../types/Icon.interface'

export const CartRemoveIcon: React.FC<IconProps> = (props) => {
    const { style, size = 40, color = 'var(--colors-foreground-brand-primary)', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg data-testid='cart-icon' height={size} style={styledWrapper} width={size} {...otherProps} viewBox='0 0 24 24'>
            <path
                d='M6 4C6.34375 4 6.65625 4.28125 6.71875 4.625L6.78125 5H19.9062C20.5625 5 21.0625 5.65625 20.875 6.28125L19.1875 12.2812C19.0625 12.7188 18.6875 13 18.2188 13H8.3125L8.59375 14.5H18.25C18.6562 14.5 19 14.8438 19 15.25C19 15.6875 18.6562 16 18.25 16H7.96875C7.625 16 7.3125 15.75 7.25 15.4062L5.375 5.5H3.75C3.3125 5.5 3 5.1875 3 4.75C3 4.34375 3.3125 4 3.75 4H6ZM7 18.5C7 17.6875 7.65625 17 8.5 17C9.3125 17 10 17.6875 10 18.5C10 19.3438 9.3125 20 8.5 20C7.65625 20 7 19.3438 7 18.5ZM19 18.5C19 19.3438 18.3125 20 17.5 20C16.6562 20 16 19.3438 16 18.5C16 17.6875 16.6562 17 17.5 17C18.3125 17 19 17.6875 19 18.5Z'
                fill='white'
            />
            <path d='M5 18L21 2' stroke='white' strokeLinecap='round' strokeWidth='2' />
        </svg>
    )
}

export default CartRemoveIcon

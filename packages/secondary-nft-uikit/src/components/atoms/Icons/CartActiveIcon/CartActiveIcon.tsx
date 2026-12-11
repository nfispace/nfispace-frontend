import React from 'react'

import { IconProps } from '../types/Icon.interface'

export const CartActiveIcon: React.FC<IconProps> = (props) => {
    const { style, size = 40, color = 'var(--colors-foreground-brand-primary)', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg data-testid='cart-active-icon' height={size} style={styledWrapper} width={size} {...otherProps} viewBox='0 4 44 44'>
            <g filter='url(#filter0_d_540_2295)'>
                <path
                    d='M13.9375 15.625C14.3887 15.625 14.7988 15.9941 14.8809 16.4453L14.9629 16.9375H32.1895C33.0508 16.9375 33.707 17.7988 33.4609 18.6191L31.2461 26.4941C31.082 27.0684 30.5898 27.4375 29.9746 27.4375H16.9727L17.3418 29.4062H30.0156C30.5488 29.4062 31 29.8574 31 30.3906C31 30.9648 30.5488 31.375 30.0156 31.375H16.5215C16.0703 31.375 15.6602 31.0469 15.5781 30.5957L13.1172 17.5938H10.9844C10.4102 17.5938 10 17.1836 10 16.6094C10 16.0762 10.4102 15.625 10.9844 15.625H13.9375ZM15.25 34.6562C15.25 33.5898 16.1113 32.6875 17.2188 32.6875C18.2852 32.6875 19.1875 33.5898 19.1875 34.6562C19.1875 35.7637 18.2852 36.625 17.2188 36.625C16.1113 36.625 15.25 35.7637 15.25 34.6562ZM31 34.6562C31 35.7637 30.0977 36.625 29.0312 36.625C27.9238 36.625 27.0625 35.7637 27.0625 34.6562C27.0625 33.5898 27.9238 32.6875 29.0312 32.6875C30.0977 32.6875 31 33.5898 31 34.6562Z'
                    fill='#00B359'
                />
                <path
                    d='M29 10.5C32.5899 10.5 35.5 13.4101 35.5 17C35.5 20.5899 32.5899 23.5 29 23.5C25.4101 23.5 22.5 20.5899 22.5 17C22.5 13.4101 25.4101 10.5 29 10.5Z'
                    fill='#EF4444'
                    stroke='white'
                />
            </g>
            <defs>
                <filter
                    colorInterpolationFilters='sRGB'
                    filterUnits='userSpaceOnUse'
                    height='64'
                    id='filter0_d_540_2295'
                    width='64'
                    x='-10'
                    y='-6'
                >
                    <feFlood floodOpacity='0' result='BackgroundImageFix' />
                    <feColorMatrix
                        in='SourceAlpha'
                        result='hardAlpha'
                        type='matrix'
                        values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
                    />
                    <feOffset />
                    <feGaussianBlur stdDeviation='5' />
                    <feComposite in2='hardAlpha' operator='out' />
                    <feColorMatrix type='matrix' values='0 0 0 0 0.0627451 0 0 0 0 0.0941176 0 0 0 0 0.156863 0 0 0 0.04 0' />
                    <feBlend in2='BackgroundImageFix' mode='normal' result='effect1_dropShadow_540_2295' />
                    <feBlend in='SourceGraphic' in2='effect1_dropShadow_540_2295' mode='normal' result='shape' />
                </filter>
            </defs>
        </svg>
    )
}

export default CartActiveIcon

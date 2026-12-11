import React from 'react'

import { IconProps } from '../types/Icon.interface'

export const ChevronLeftPagination: React.FC<IconProps> = (props) => {
    const { style, size = 16, color = '#F8F8F6', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg
            data-testid='left-pagination-chevron-icon'
            fill='none'
            style={styledWrapper}
            {...otherProps}
            height={size}
            viewBox='0 0 16 16'
            width={size}
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                clipRule='evenodd'
                d='M11.3536 1.64645C11.1583 1.45118 10.8417 1.45118 10.6464 1.64645L4.64645 7.64645C4.45118 7.84171 4.45118 8.15829 4.64645 8.35355L10.6464 14.3536C10.8417 14.5488 11.1583 14.5488 11.3536 14.3536C11.5488 14.1583 11.5488 13.8417 11.3536 13.6464L5.70711 8L11.3536 2.35355C11.5488 2.15829 11.5488 1.84171 11.3536 1.64645Z'
                fill={color}
                fillRule='evenodd'
            />
        </svg>
    )
}

export default ChevronLeftPagination

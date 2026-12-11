import React from 'react'

import { IconProps } from '../types/Icon.interface'

export const ChevronUpIcon: React.FC<IconProps> = (props) => {
    const { style, size = 24, color = '#000000', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    const width = size
    const height = (size * 12) / 8
    return (
        <svg
            data-testid='chevron-up-icon'
            fill='none'
            style={styledWrapper}
            {...otherProps}
            height={height}
            viewBox='0 0 24 24'
            width={width}
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M10.8711 7.36621C11.3594 6.87793 12.1523 6.87793 12.6406 7.36621L20.1406 14.8662C20.6289 15.3545 20.6289 16.1475 20.1406 16.6357C19.6523 17.124 18.8594 17.124 18.3711 16.6357L11.7539 10.0186L5.13672 16.6318C4.64844 17.1201 3.85547 17.1201 3.36719 16.6318C2.87891 16.1436 2.87891 15.3506 3.36719 14.8623L10.8672 7.3623L10.8711 7.36621Z'
                fill={color}
            />
        </svg>
    )
}

export default ChevronUpIcon

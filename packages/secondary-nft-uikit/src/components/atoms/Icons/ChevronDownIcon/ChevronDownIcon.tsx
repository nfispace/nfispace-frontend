import React from 'react'

import { IconProps } from '../types/Icon.interface'

export const ChevronDownIcon: React.FC<IconProps> = (props) => {
    const { style, size = 24, color = '#000000', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }

    return (
        <svg
            fill='none'
            style={styledWrapper}
            {...otherProps}
            data-testid='chevron-down-icon'
            height={size}
            viewBox='0 0 24 24'
            width={size}
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M10.8711 16.6357C11.3594 17.124 12.1523 17.124 12.6406 16.6357L20.1406 9.13574C20.6289 8.64746 20.6289 7.85449 20.1406 7.36621C19.6523 6.87793 18.8594 6.87793 18.3711 7.36621L11.7539 13.9834L5.13672 7.37012C4.64844 6.88184 3.85547 6.88184 3.36719 7.37012C2.87891 7.8584 2.87891 8.65137 3.36719 9.13965L10.8672 16.6396L10.8711 16.6357Z'
                fill={color}
            />
        </svg>
    )
}

export default ChevronDownIcon

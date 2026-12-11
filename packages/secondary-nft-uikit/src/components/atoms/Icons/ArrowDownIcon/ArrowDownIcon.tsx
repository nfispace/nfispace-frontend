import React from 'react'

import { IconProps } from '../types/Icon.interface'

export interface IArrowDownIconProps extends IconProps {}

export const ArrowDownIcon: React.FC<IArrowDownIconProps> = (props) => {
    const { style, size = 24, color = '#000000', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg
            data-testid='arrow-down-icon'
            fill='none'
            height={size}
            style={styledWrapper}
            {...otherProps}
            viewBox='0 0 24 24'
            width={size}
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M10.6211 20.1328C11.1094 20.6211 11.9023 20.6211 12.3906 20.1328L18.6406 13.8828C19.1289 13.3945 19.1289 12.6016 18.6406 12.1133C18.1523 11.625 17.3594 11.625 16.8711 12.1133L12.7539 16.2344V4.25C12.7539 3.55859 12.1953 3 11.5039 3C10.8125 3 10.2539 3.55859 10.2539 4.25V16.2305L6.13672 12.1172C5.64844 11.6289 4.85547 11.6289 4.36719 12.1172C3.87891 12.6055 3.87891 13.3984 4.36719 13.8867L10.6172 20.1367L10.6211 20.1328Z'
                fill={color}
            />
        </svg>
    )
}

export default ArrowDownIcon

import React from 'react'

import { IconProps } from '../types/Icon.interface'

export interface ICloseXMarkIconProps extends IconProps {}

export const CloseXMarkIcon: React.FC<ICloseXMarkIconProps> = (props) => {
    const { style, size = 60, color = 'var(--colors-foreground-error-primary)', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg
            fill='none'
            height={size}
            style={styledWrapper}
            {...otherProps}
            data-testid='x-mark-icon'
            viewBox='0 0 60 61'
            width={size}
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M20.5078 21.0078C21.5625 19.9531 23.3203 19.9531 24.375 21.0078L29.8828 26.6328L35.5078 21.0078C36.5625 19.9531 38.3203 19.9531 39.375 21.0078C40.5469 22.1797 40.5469 23.9375 39.375 24.9922L33.8672 30.5L39.375 36.0078C40.5469 37.1797 40.5469 38.9375 39.375 39.9922C38.3203 41.1641 36.5625 41.1641 35.5078 39.9922L29.8828 34.4844L24.375 39.9922C23.3203 41.1641 21.5625 41.1641 20.5078 39.9922C19.3359 38.9375 19.3359 37.1797 20.5078 36.0078L26.0156 30.5L20.5078 24.9922C19.3359 23.9375 19.3359 22.1797 20.5078 21.0078ZM60 30.5C60 47.1406 46.5234 60.5 30 60.5C13.3594 60.5 0 47.1406 0 30.5C0 13.9766 13.3594 0.5 30 0.5C46.5234 0.5 60 13.9766 60 30.5ZM30 6.125C16.5234 6.125 5.625 17.1406 5.625 30.5C5.625 43.9766 16.5234 54.875 30 54.875C43.3594 54.875 54.375 43.9766 54.375 30.5C54.375 17.1406 43.3594 6.125 30 6.125Z'
                fill={color}
            />
        </svg>
    )
}

export default CloseXMarkIcon

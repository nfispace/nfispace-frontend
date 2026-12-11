import React from 'react'

import { IconProps } from '../types/Icon.interface'

export const ChevronRightIcon: React.FC<IconProps> = (props) => {
    const { style, size = 32, color = '#000000', ...otherProps } = props
    const styledWrapper = { ...style, fontSize: size + 'px', color: color }
    return (
        <svg
            data-testid='right-chevron-icon'
            fill='none'
            style={styledWrapper}
            {...otherProps}
            height={size}
            viewBox='0 0 32 32'
            width={size}
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M19.7742 15.0536L14.1209 9.40026C13.9969 9.27529 13.8495 9.17609 13.687 9.1084C13.5245 9.04071 13.3502 9.00586 13.1742 9.00586C12.9982 9.00586 12.8239 9.04071 12.6615 9.1084C12.499 9.17609 12.3515 9.27529 12.2276 9.40026C11.9792 9.65007 11.8398 9.98801 11.8398 10.3403C11.8398 10.6925 11.9792 11.0304 12.2276 11.2803L16.9476 16.0003L12.2276 20.7203C11.9792 20.9701 11.8398 21.308 11.8398 21.6603C11.8398 22.0125 11.9792 22.3504 12.2276 22.6003C12.3522 22.7238 12.4999 22.8216 12.6624 22.888C12.8248 22.9543 12.9988 22.9879 13.1742 22.9869C13.3497 22.9879 13.5237 22.9543 13.6861 22.888C13.8486 22.8216 13.9963 22.7238 14.1209 22.6003L19.7742 16.9469C19.8992 16.823 19.9984 16.6755 20.0661 16.513C20.1338 16.3505 20.1686 16.1763 20.1686 16.0003C20.1686 15.8242 20.1338 15.65 20.0661 15.4875C19.9984 15.325 19.8992 15.1775 19.7742 15.0536Z'
                fill={color}
            />
        </svg>
    )
}

export default ChevronRightIcon

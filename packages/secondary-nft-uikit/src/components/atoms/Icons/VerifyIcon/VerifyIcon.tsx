import { IconProps } from '../types/Icon.interface'

interface IVerifyIconProps extends IconProps {
    tickColor?: string
}

export const VerifyIcon = (props: IVerifyIconProps) => {
    const { size = 16, tickColor = 'white' } = props

    return (
        <svg
            className='inline-block'
            data-testid='verify-icon'
            fill='none'
            height={`${size}`}
            viewBox='0 0 16 16'
            width={`${size}`}
            xmlns='http://www.w3.org/2000/svg'
        >
            <g id='size=16'>
                <g id='Star 2'>
                    <path
                        d='M6.67896 0.748774C7.49842 0.284304 8.5016 0.284303 9.32106 0.748774L11.48 1.97247L13.6192 3.23032C14.4312 3.70776 14.9328 4.57654 14.9403 5.51845L14.96 8L14.9403 10.4816C14.9328 11.4235 14.4312 12.2922 13.6192 12.7697L11.48 14.0275L9.32106 15.2512C8.5016 15.7157 7.49842 15.7157 6.67896 15.2512L4.52001 14.0275L2.38079 12.7697C1.56881 12.2922 1.06722 11.4235 1.05974 10.4816L1.04001 8L1.05974 5.51845C1.06722 4.57654 1.56881 3.70776 2.38078 3.23033L4.52001 1.97247L6.67896 0.748774Z'
                        fill='#47D344'
                    />
                    <path
                        d='M6.67896 0.748774C7.49842 0.284304 8.5016 0.284303 9.32106 0.748774L11.48 1.97247L13.6192 3.23032C14.4312 3.70776 14.9328 4.57654 14.9403 5.51845L14.96 8L14.9403 10.4816C14.9328 11.4235 14.4312 12.2922 13.6192 12.7697L11.48 14.0275L9.32106 15.2512C8.5016 15.7157 7.49842 15.7157 6.67896 15.2512L4.52001 14.0275L2.38079 12.7697C1.56881 12.2922 1.06722 11.4235 1.05974 10.4816L1.04001 8L1.05974 5.51845C1.06722 4.57654 1.56881 3.70776 2.38078 3.23033L4.52001 1.97247L6.67896 0.748774Z'
                        fill='#47D344'
                    />
                </g>
                <path
                    clipRule='evenodd'
                    d='M10.8133 3.1272L8.66359 1.90874C8.25197 1.67543 7.74805 1.67543 7.33642 1.90874L5.18671 3.1272L3.05661 4.37969C2.64874 4.61951 2.39679 5.05591 2.39303 5.52905L2.37338 8L2.39303 10.471C2.39679 10.9441 2.64874 11.3805 3.05661 11.6203L5.18671 12.8728L7.33643 14.0913C7.74805 14.3246 8.25197 14.3246 8.66359 14.0913L10.8133 12.8728L12.9434 11.6203C13.3513 11.3805 13.6032 10.9441 13.607 10.471L13.6266 8L13.607 5.52905C13.6032 5.05591 13.3513 4.61951 12.9434 4.37969L10.8133 3.1272ZM11.48 1.97247L9.32106 0.748774C8.5016 0.284303 7.49842 0.284304 6.67896 0.748774L4.52001 1.97247L2.38078 3.23033C1.56881 3.70776 1.06722 4.57654 1.05974 5.51845L1.04001 8L1.05974 10.4816C1.06722 11.4235 1.56881 12.2922 2.38079 12.7697L4.52001 14.0275L6.67896 15.2512C7.49842 15.7157 8.5016 15.7157 9.32106 15.2512L11.48 14.0275L13.6192 12.7697C14.4312 12.2922 14.9328 11.4235 14.9403 10.4816L14.96 8L14.9403 5.51845C14.9328 4.57654 14.4312 3.70776 13.6192 3.23032L11.48 1.97247Z'
                    fill='black'
                    fillOpacity='0.04'
                    fillRule='evenodd'
                    id='Star 2 (Stroke)'
                />
                <g filter='#47D344' id='Vector 2 (Stroke)'>
                    <path
                        clipRule='evenodd'
                        d='M11.1809 5.8474C11.6334 6.32461 11.6133 7.07825 11.1361 7.53071L7.99657 10.5075C7.53723 10.943 6.81741 10.943 6.35807 10.5075L5.18075 9.39117C4.70354 8.93871 4.68348 8.18507 5.13594 7.70787C5.5884 7.23066 6.34204 7.2106 6.81925 7.66306L7.17732 8.00257L9.49761 5.8026C9.97481 5.35014 10.7285 5.3702 11.1809 5.8474Z'
                        fill={tickColor}
                        fillRule='evenodd'
                    />
                </g>
            </g>
            <defs>
                <filter
                    colorInterpolationFilters='sRGB'
                    filterUnits='userSpaceOnUse'
                    height='5.75815'
                    id='filter0_d_114_3089'
                    width='6.69827'
                    x='4.8093'
                    y='5.47595'
                >
                    <feFlood floodOpacity='0' result='BackgroundImageFix' />
                    <feColorMatrix
                        in='SourceAlpha'
                        result='hardAlpha'
                        type='matrix'
                        values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0'
                    />
                    <feOffset dy='0.4' />
                    <feComposite in2='hardAlpha' operator='out' />
                    <feColorMatrix type='matrix' values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.08 0' />
                    <feBlend in2='BackgroundImageFix' mode='normal' result='effect1_dropShadow_114_3089' />
                    <feBlend in='SourceGraphic' in2='effect1_dropShadow_114_3089' mode='normal' result='shape' />
                </filter>
                <linearGradient
                    gradientUnits='userSpaceOnUse'
                    id='paint0_linear_114_3089'
                    x1='8.00001'
                    x2='8.00001'
                    y1='16'
                    y2='-1.04904e-05'
                >
                    <stop stopColor='#47D344' />
                </linearGradient>
                <linearGradient
                    gradientUnits='userSpaceOnUse'
                    id='paint1_linear_114_3089'
                    x1='8.00001'
                    x2='8.00001'
                    y1='-1.01626e-05'
                    y2='16'
                >
                    <stop stopColor={tickColor} stopOpacity='0.16' />
                    <stop offset='1' stopColor={tickColor} stopOpacity='0' />
                </linearGradient>
            </defs>
        </svg>
    )
}

export default VerifyIcon

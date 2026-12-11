/**
 * @type {import('@types/tailwindcss/tailwind-config').TailwindConfig}
 */
const plugin = require('tailwindcss/plugin')
const defaultTheme = require('tailwindcss/defaultTheme')

const designTokens = require('./design-token-class')
const gradientClass = require('./gradient-class')

module.exports = {
    content: [
        './src/**/*.{ts,tsx}',
        '../secondary-nft-uikit/src/**/*.{ts,tsx}',
        '../secondary-nft-uikit/.storybook/**/*.{ts,tsx}'
    ],
    presets: [],
    future: {
        hoverOnlyWhenSupported: true
    },
    theme: {
        // Breakpoints from the design spec:
        // Mobile Size: 320-767px
        // Tablet Size: 768-1439px
        // Desktop Size: 1440px and up

        ...defaultTheme,
        screens: {
            mobile: { min: '320px', max: '767px' },
            mediumMobile: { min: '320px', max: '429px' },
            miniMobile: { min: '320px', max: '360px' },
            miniTablet: { min: '768px', max: '1199px' },
            tablet: { min: '768px', max: '1439px' },
            desktop: { min: '1440px' },
            largeDesktop: { min: '1824px' },
            fhdDesktop: { min: '1920px' },
            xlDesktop: { min: '3000px' },
            xxlDesktop: { min: '3840px' }
        },
        extend: {
            padding: {
                safeBottom: 'env(safe-area-inset-bottom)',
                safeTop: 'env(safe-area-inset-top)',
                safeLeft: 'env(safe-area-inset-left)',
                safeRight: 'env(safe-area-inset-right)'
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0%) transform-gpu' },
                    '50%': { transform: 'translateX(-43%)' },
                    '75%': { transform: 'translateX(-47%)' },
                    '100%': { transform: 'translateX(-50.05%)' }
                },
                fadeIn: {
                    '0%': { opacity: '0%', display: 'none' },
                    '100%': { opacity: '0%' }
                },
                fadeOut: {
                    '0%': { opacity: '100%' },
                    '100%': { opacity: '0%', display: 'none' }
                },
                slideToRight: {
                    '0%': { transform: 'translateX(-100%)' },
                    '100%': { transform: 'translateX(0)', display: 'none' }
                },
                slideToLeft: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-100%)', display: 'none' }
                },
                fadeInModal: {
                    '0%': { opacity: '0%' },
                    '100%': { opacity: '100%' }
                },
                fadeOutModal: {
                    '0%': { opacity: '100%' },
                    '100%': { opacity: '0%', display: 'none' }
                },
                'infinite-scroll': {
                    from: { transform: 'translateX(0)' },
                    to: { transform: 'translateX(-100%)' }
                },
                ...defaultTheme.keyframes
            },
            animation: {
                'marquee-faster': 'marquee 5s linear',
                fade: 'fadeOut 5s linear',
                'fade-in-tooltip': 'fadeIn 200ms',
                'toast-fade': 'fadeOut 200ms ease',
                fadeInModal: 'fadeInModal 200ms ease',
                fadeOutModal: 'fadeOutModal 200ms ease',
                slideToRightModal: 'slideToRight 200ms linear',
                slideToLeftModal: 'slideToLeft 200ms linear',
                'infinite-scroll': 'infinite-scroll 40s linear infinite',
                ...defaultTheme.animation
            },
            opacity: {
                56: '0.56'
            },
            boxShadow: {
                n: '0px -1px 6.2px 0px rgba(173, 184, 201, 0.2)',
                r: '0px -1px 8px 0px rgba(129, 236, 64, 0.42)',
                sr: '0px -1px 8px 0px rgba(64, 133, 236, 0.42)',
                ur: '0px -1px 8px 0px rgba(236, 105, 64, 0.42)',
                usr: '0px -1px 8px 0px rgba(140, 64, 236, 0.42)',
                ssr: '0px -1px 8px 0px rgba(64, 133, 236, 0.42)',
                tooltip: '1px -3px 26px 0px rgba(0, 0, 0, 0.61)'
            },
            ...designTokens?.baseCompomnent
        }
    },
    plugins: [
        plugin(function ({ matchUtilities, theme }) {
            matchUtilities(
                {
                    'bg-gradient': (angle) => ({
                        'background-image': `linear-gradient(${angle}, var(--tw-gradient-stops))`
                    })
                },
                {
                    // values from config and defaults you wish to use most
                    values: Object.assign(
                        theme('bgGradientDeg', {}), // name of config key. Must be unique
                        {
                            10: '10deg', // bg-gradient-10
                            15: '15deg',
                            20: '20deg',
                            25: '25deg',
                            30: '30deg',
                            45: '45deg',
                            60: '60deg',
                            90: '90deg',
                            120: '120deg',
                            135: '135deg'
                        }
                    )
                }
            )
        }),
        // Note : generate
        plugin(function ({ addComponents }) {
            addComponents({ ...designTokens?.customComponent, ...gradientClass?.customComponent })
        })
    ]
}

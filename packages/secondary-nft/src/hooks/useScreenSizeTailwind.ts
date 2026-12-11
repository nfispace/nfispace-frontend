import { useEffect, useState } from 'react'
import { isDesktop, isMobile, isTablet } from 'react-device-detect'

import * as twScreen from '../../tailwind.config'

interface TwScreen {
    theme: {
        screens: {
            mobile: {
                min?: string
                max?: string
            }
            mediumMobile: {
                min?: string
                max?: string
            }
            miniMobile: {
                min?: string
                max?: string
            }
            tablet: {
                min?: string
                max?: string
            }
            miniTablet: {
                min?: string
                max?: string
            }
            desktop: {
                min?: string
                max?: string
            }
            largeDesktop: {
                min?: string
                max?: string
            }
            fhdDesktop: {
                min?: string
                max?: string
            }
            xlDesktop: {
                min?: string
                max?: string
            }
            xxlDesktop: {
                min?: string
                max?: string
            }
        }
    }
}

export enum ScreenSize {
    Mobile = 'mobile',
    MiniMobile = 'miniMobile',
    MediumMobile = 'mediumMobile',
    Tablet = 'tablet',
    MiniTablet = 'miniTablet',
    Desktop = 'desktop',
    LargeDesktop = 'largeDesktop',
    FHDDesktop = 'fhdDesktop',
    XlDesktop = 'xlDesktop',
    XxlDesktop = 'xxlDesktop',
    Unknown = 'unknown'
}

const getScreenSizeByServer = (): ScreenSize => {
    if (isMobile) {
        return ScreenSize.Mobile
    } else if (isDesktop) {
        return ScreenSize.Desktop
    } else if (isTablet) {
        return ScreenSize.Tablet
    }

    return ScreenSize.Desktop
}

const getScreenSizeByClient = (screenWidth: number): ScreenSize => {
    const {
        mobile,
        miniMobile,
        mediumMobile,
        tablet,
        miniTablet,
        desktop,
        largeDesktop,
        fhdDesktop,
        xlDesktop,
        xxlDesktop
    }: TwScreen['theme']['screens'] = twScreen.theme.screens
    const toPx = (value?: string) => Number(value?.split('px')[0] ?? 0)
    const mobileMax = toPx(mobile.max)
    const mediumMobileMax = toPx(mediumMobile.max)
    const miniMobileMax = toPx(miniMobile.max)
    const tabletMax = toPx(tablet.max)
    const miniTabletMax = toPx(miniTablet.max)
    const desktopMin = toPx(desktop.min)
    const largeDesktopMin = toPx(largeDesktop.min)
    const fhdDesktopMin = toPx(fhdDesktop.min)
    const xlDesktopMin = toPx(xlDesktop.min)
    const xxlDesktopMin = toPx(xxlDesktop.min)
    if (screenWidth < mobileMax) {
        return ScreenSize.Mobile
    } else if (screenWidth < mediumMobileMax) {
        return ScreenSize.Mobile
    } else if (screenWidth < miniMobileMax) {
        return ScreenSize.Mobile
    } else if (screenWidth <= tabletMax) {
        return ScreenSize.Tablet
    } else if (screenWidth < miniTabletMax) {
        return ScreenSize.Tablet
    } else if (screenWidth >= xxlDesktopMin) {
        return ScreenSize.XxlDesktop
    } else if (screenWidth >= xlDesktopMin) {
        return ScreenSize.XlDesktop
    } else if (screenWidth >= fhdDesktopMin) {
        return ScreenSize.FHDDesktop
    } else if (screenWidth >= largeDesktopMin) {
        return ScreenSize.LargeDesktop
    } else if (screenWidth >= desktopMin) {
        return ScreenSize.Desktop
    } else {
        return ScreenSize.Unknown
    }
}

const useScreenSizeTailwind = (): ScreenSize => {
    // Noted : the server has no width to measure, so it answers from the user agent.
    // The client's first render has to give the same answer or React throws the
    // server's markup away -- it cannot measure and match at the same time. So both
    // start from the user agent, and the effect below switches to the real width as
    // soon as there is a document to measure.
    const [screenSize, setScreenSize] = useState<ScreenSize>(getScreenSizeByServer)

    useEffect(() => {
        const handleResize = () => {
            setScreenSize(getScreenSizeByClient(window.innerWidth))
        }

        // Corrects the user-agent guess once, for the cases it gets wrong: a desktop
        // browser at a narrow window, a tablet held either way.
        handleResize()

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    return screenSize
}

export default useScreenSizeTailwind

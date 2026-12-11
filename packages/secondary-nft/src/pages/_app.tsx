import type { AppProps } from 'next/app'
import dynamic from 'next/dynamic'
import Head from 'next/head'
import { useRouter } from 'next/router'
import 'react-multi-carousel/lib/styles.css'
import { SWRConfig } from 'swr'

import AuthProvider from '@components/auth/AuthProvider'
import ErrorBoundary from '@components/error/ErrorBoundary'
import MultiCurrencyEstimatePriceProvider from '@components/estimate-provider/MultiCurrencyEstimatePriceProvider'
import ReduxProvider from '@components/redux/ReduxProvider'
import CartProvider from '@providers/CartProvider'
import { IS_INDEXABLE } from '@lib/site'
import { swrDefaults } from '@lib/swr'
import '../../styles/globals.css'
import '../../styles/layout.css'

const ToastContainer = dynamic(() => import('@components/toast/container'), { ssr: false })

function MyApp({ Component, pageProps }: AppProps) {
    const router = useRouter()

    // Remount on a new route (path and dynamic segments) but not on query changes, which
    // would throw away filter, sort and paging state.
    const routeKey = router.asPath.split(/[?#]/)[0]

    return (
        <>
            <Head>
                <link href={'/favicon.png'} rel='icon' type='image/png' />
                <meta content='initial-scale=1.0, width=device-width' name='viewport' />
                {!IS_INDEXABLE && <meta content='noindex, nofollow' name='robots' />}
            </Head>

            <SWRConfig value={swrDefaults}>
                <ReduxProvider>
                    <AuthProvider />
                    <MultiCurrencyEstimatePriceProvider />
                    <CartProvider>
                        <ErrorBoundary key={routeKey}>
                            <Component {...pageProps} />
                        </ErrorBoundary>
                        <ToastContainer />
                    </CartProvider>
                </ReduxProvider>
            </SWRConfig>
        </>
    )
}

export default MyApp

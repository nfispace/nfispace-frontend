import Document, { Head, Html, Main, NextScript } from 'next/document'
import Script from 'next/script'

import { cookieWowId } from '@constants/cookie-wow-id'
class MyDocument extends Document {
    render() {
        return (
            <Html className='bg-colors-background-primary no-scrollbar'>
                <Head>
                    <link href='https://cookiecdn.com' rel='dns-prefetch' />
                    <link href='https://cookiecdn.com' rel='preconnect' />

                    {/* Cookie Consent by https://www.cookiewow.com */}
                    {cookieWowId && (
                        <Script
                            id='cookieWowScript'
                            src='https://cookiecdn.com/cwc.js'
                            strategy='beforeInteractive'
                            type='text/javascript'
                        />
                    )}
                    {cookieWowId && (
                        <Script
                            data-cwcid={cookieWowId}
                            id='cookieWow'
                            src={`https://cookiecdn.com/configs/${cookieWowId}`}
                            strategy='beforeInteractive'
                            type='text/javascript'
                        />
                    )}
                </Head>
                <body className='no-scrollbar'>
                    <Main />
                    <NextScript />
                </body>
            </Html>
        )
    }
}

export default MyDocument

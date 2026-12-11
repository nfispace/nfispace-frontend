const path = require('path')

const withTranslate = require('next-translate-plugin')
const withBundleAnalyzer = require('@next/bundle-analyzer')({
    enabled: process.env.ANALYZE === 'true',
    openAnalyzer: false
})

const securityHeaders = [
    // users sign wallet transactions here, so the site must never be framed (clickjacking)
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
]

/** @type {import('next').NextConfig} */
const nextConfig = {
    distDir: './dist',
    // self-contained server in dist/standalone for the Docker image; traced from the repo
    // root so the uikit workspace package is included
    output: 'standalone',
    outputFileTracingRoot: path.join(__dirname, '../..'),
    poweredByHeader: false,
    reactStrictMode: false,
    productionBrowserSourceMaps: false,
    transpilePackages: ['@marketplace/secondary-nft-uikit'],
    images: {
        // NFT media comes from arbitrary hosts and is already resized by the backend CDN
        // (CDN_ENDPOINT). Optimizing it here would turn /_next/image into an open proxy.
        unoptimized: true
    },
    eslint: {
        // lint runs as its own step (`yarn lint`), not as part of the build
        ignoreDuringBuilds: true
    },
    async headers() {
        return [{ source: '/:path*', headers: securityHeaders }]
    },
    async rewrites() {
        return [
            { source: '/healthz', destination: '/api/healthz' },
            { source: '/robots.txt', destination: '/api/robots' },
            { source: '/sitemap.xml', destination: '/api/sitemap' }
        ]
    },
    experimental: {
        webpackMemoryOptimizations: true
    }
}

module.exports = withBundleAnalyzer(withTranslate(nextConfig))

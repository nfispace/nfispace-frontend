module.exports = {
    locales: ['en'],
    defaultLocale: 'en',
    logBuild: false,
    loadLocaleFrom: (lang, ns) => import(`./src/locales/${lang}/${ns}.json`).then((m) => m.default),
    pages: {
        '*': ['secondary']
    },
    localeDetection: false
}

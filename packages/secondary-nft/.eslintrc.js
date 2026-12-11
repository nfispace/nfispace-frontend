const eslintCommon = require('../../eslint-common')

const config = {
    ...eslintCommon.commonConfig,
    extends: [...eslintCommon.commonExtends, 'next/core-web-vitals'],
    rules: {
        ...eslintCommon.commonRules,
        'import/no-unused-modules': [
            'error',
            {
                unusedExports: true,
                // pages are Next.js entry points; services/ is the API contract the uikit package also imports
                ignoreExports: ['**/pages/**/*.{ts,tsx}', '**/src/services/**/*.ts'],
            },
        ],
    },
}

module.exports = config

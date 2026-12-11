/// <reference types="vite/client" />

import path from 'path'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// The kit imports some app modules, which use the app's tsconfig path aliases.
const appSrc = path.resolve(__dirname, '../secondary-nft/src')
const appAliases = [
    'components',
    'redux',
    'services',
    'helpers',
    'utils',
    'hooks',
    'constants',
    'contexts',
    'providers',
    'lib',
    'contracts',
]

// https://vitejs.dev/config/
export default defineConfig({
    build: {
        sourcemap: true,
    },
    test: {
        environment: 'jsdom', // Use jsdom for DOM manipulation testing
        globals: true, // Enable global testing APIs like `describe`, `it`, etc.
        snapshotFormat: {
            escapeString: true, // Escape special characters in snapshot
            printBasicPrototype: true, // Print basic prototype in snapshots
        },
        coverage: {
            reporter: ['html', 'json', 'text'],
        },
        include: [
            'src/components/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
            'src/helpers/**.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}',
        ],

        exclude: ['lib', 'node_modules', 'docs'],
        setupFiles: 'src/setup-tests.ts',
        // Storybook's Next.js framework preview is ESM with extension-less imports; let Vite resolve it
        server: { deps: { inline: [/@storybook\/nextjs/] } },
    },
    resolve: {
        alias: appAliases.map((name) => ({ find: new RegExp(`^@${name}/`), replacement: `${appSrc}/${name}/` })),
    },
    plugins: [react()],
})

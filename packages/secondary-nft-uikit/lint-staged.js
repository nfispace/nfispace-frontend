module.exports = {
    '*.{js,jsx,ts,tsx}': [
        'eslint --cache --fix',
        'vitest related --run --passWithNoTests',
        () => 'tsc -p tsconfig.json --noEmit',
    ],
    '*.{js,jsx,ts,tsx,json,css,js}': ['prettier --write'],
}

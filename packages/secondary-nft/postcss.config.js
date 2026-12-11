module.exports = {
    plugins: {
        'postcss-import': {}, // Support @import in your CSS
        tailwindcss: {}, // Use Tailwind CSS (if applicable)
        cssnano: {
            preset: 'default' // Minify the CSS in production
        }
    }
}

import { dirname, join } from "path";
const config = {
    staticDirs: ['../public'],
    stories: ['../src/components/**/*.stories.@(js|jsx|ts|tsx)'],
    addons: [
        getAbsolutePath("@storybook/addon-links"),
        getAbsolutePath("@storybook/addon-essentials"),
        getAbsolutePath("@storybook/addon-interactions"),
        getAbsolutePath("storybook-dark-mode"),
        getAbsolutePath("@storybook/addon-a11y"),
        "@chromatic-com/storybook"
    ],
    framework: {
        name: getAbsolutePath("@storybook/nextjs"),
        options: {},
    },
    typescript: {
        reactDocgen: 'react-docgen-typescript',
    },
    docs: {
        autodocs: true,
    },
}

export default config

function getAbsolutePath(value) {
    return dirname(require.resolve(join(value, "package.json")));
}

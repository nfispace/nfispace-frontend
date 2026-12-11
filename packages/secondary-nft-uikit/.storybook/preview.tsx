import type { Decorator, Parameters } from '@storybook/react'

import Style from './style'

export const decorators: Decorator[] = [
    (StoryFn) => (
        <Style>
            <StoryFn />
        </Style>
    ),
]

export const parameters: Parameters = {
    nextjs: { router: { pathname: '/' } },
    controls: {
        matchers: {
            color: /(background|color)$/i,
            date: /Date$/,
        },
    },
    darkMode: {
        current: 'dark',
        darkClass: 'dark',
        stylePreview: true,
    },
}

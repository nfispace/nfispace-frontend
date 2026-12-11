import type { Meta, StoryFn } from '@storybook/react'

import { Banner, IBannerProps } from './Banner'

export default {
    title: 'organisms/Banner',
    component: Banner,
    argTypes: {},
} as Meta

const Template: StoryFn<IBannerProps> = (args) => <Banner {...args} />
export const DefaultBanner = Template.bind({})
DefaultBanner.storyName = 'Banner'
DefaultBanner.args = {
    items: [
        {
            id: 'banner-1',
            title: 'Sample marketplace',
            description: 'Discover, collect and trade digital items from a growing set of collections.',
            image: 'https://placehold.co/1440x470.png',
            button_name: 'Explore',
            button_link: 'https://example.com',
        },
        {
            id: 'banner-2',
            title: 'Sample collection',
            description: 'A new sample collection is now live.',
            image: 'https://placehold.co/1440x470.png',
            button_name: 'View collection',
            button_link: 'https://example.com',
        },
    ],
}

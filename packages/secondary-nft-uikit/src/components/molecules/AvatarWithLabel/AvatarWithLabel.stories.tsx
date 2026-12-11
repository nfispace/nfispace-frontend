import type { Meta, StoryFn } from '@storybook/react'

import type { IAvatarWithLabelProps } from './AvatarWithLabel'
import { AvatarWithLabel } from './AvatarWithLabel'

export default {
    title: 'molecules/AvatarWithLabel',
    component: AvatarWithLabel,
    argTypes: {
        type: {
            options: ['IMAGE', 'VIDEO', 'IDENTICON'],
            control: { type: 'inline-radio' },
        },
    },
} as Meta

const Template: StoryFn<IAvatarWithLabelProps> = (args) => <AvatarWithLabel {...args} />

export const DefaultAvatar = Template.bind({})
DefaultAvatar.storyName = 'AvatarWithLabel'
DefaultAvatar.args = {
    src: 'https://flowbite.com/docs/images/people/profile-picture-5.jpg',
    size: 40,
    circle: false,
    type: 'IMAGE',
}

export const VideoAvatar = Template.bind({})
VideoAvatar.storyName = 'Video AvatarWithLabel'
VideoAvatar.args = {
    src: 'https://media.istockphoto.com/id/1226551203/th/%E0%B8%A7%E0%B8%B4%E0%B8%94%E0%B8%B5%E0%B9%82%E0%B8%AD/%E0%B8%95%E0%B8%B1%E0%B8%A7%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%8C%E0%B8%95%E0%B8%B9%E0%B8%99-3d-%E0%B8%AA%E0%B8%B1%E0%B8%95%E0%B8%A7%E0%B9%8C%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%A2%E0%B8%82%E0%B8%99%E0%B8%94%E0%B8%81%E0%B9%80%E0%B8%95%E0%B9%89%E0%B8%99%E0%B8%A3%E0%B9%8D%E0%B8%B2%E0%B8%AE%E0%B8%B4%E0%B8%9B%E0%B8%AE%E0%B8%AD%E0%B8%9B%E0%B9%80%E0%B8%AB%E0%B8%99%E0%B8%B7%E0%B8%AD%E0%B8%9E%E0%B8%B7%E0%B9%89%E0%B8%99%E0%B8%AB%E0%B8%A5%E0%B8%B1%E0%B8%87%E0%B8%AA%E0%B8%B5%E0%B8%8A%E0%B8%A1%E0%B8%9E%E0%B8%B9%E0%B8%84%E0%B8%99%E0%B8%AA%E0%B8%A7%E0%B8%A1%E0%B8%8A%E0%B8%B8%E0%B8%94%E0%B8%A1%E0%B8%AD%E0%B8%99%E0%B8%AA%E0%B9%80%E0%B8%95%E0%B8%AD%E0%B8%A3%E0%B9%8C%E0%B8%82%E0%B8%99%E0%B8%A2%E0%B8%B2%E0%B8%A7%E0%B8%AA%E0%B8%B5%E0%B9%80%E0%B8%AB%E0%B8%A5%E0%B8%B7%E0%B8%AD.mp4?s=mp4-640x640-is&k=20&c=UwCvYAvs451EAh_mOOwOUb4bzulhgD2HKYFRs3LF3bY=',
    size: 40,
    circle: false,
    type: 'VIDEO',
}

export const IdenticonAvatar = Template.bind({})
IdenticonAvatar.storyName = 'Identicon AvatarWithLabel'
IdenticonAvatar.args = {
    src: 'https://flowbite.com/docs/images/people/profile-picture-5.jpg',
    size: 40,
    circle: false,
    type: 'IDENTICON',
}

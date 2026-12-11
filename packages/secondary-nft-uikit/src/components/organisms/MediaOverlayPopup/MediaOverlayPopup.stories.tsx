import type { Meta, StoryFn } from '@storybook/react'

import type { IMediaOverlayPopup } from './MediaOverlayPopup'
import { MediaOverlayPopup } from './MediaOverlayPopup'

export default {
    title: 'organisms/MediaOverlayPopup',
    component: MediaOverlayPopup,
} as Meta

const Template: StoryFn<IMediaOverlayPopup> = (args) => {
    return (
        <div className='relative h-[300px]'>
            <MediaOverlayPopup {...args} className={'rounded-t-xl border bg-gray-300 p-4'} visible={args?.visible} />
        </div>
    )
}

export const DefaultMediaOverlayPopup = Template.bind({})
DefaultMediaOverlayPopup.storyName = 'Default'
DefaultMediaOverlayPopup.args = {
    src: 'https://placehold.co/600x400.png',
    srcType: 'IMAGE',
    alt: 'DefaultMediaOverlayPopup',
    visible: true,
}

export const VideoMediaOverlayPopup = Template.bind({})
VideoMediaOverlayPopup.storyName = 'Video'
VideoMediaOverlayPopup.args = {
    src: 'https://placehold.co/600x400.png',
    srcType: 'IMAGE',
    alt: 'VideoMediaOverlayPopup',
    visible: true,
}

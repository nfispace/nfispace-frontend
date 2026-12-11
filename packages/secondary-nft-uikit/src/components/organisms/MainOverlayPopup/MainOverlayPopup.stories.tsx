import type { Meta, StoryFn } from '@storybook/react'

import type { IMainOverlayPopup } from './MainOverlayPopup'
import { MainOverlayPopup } from './MainOverlayPopup'

export default {
    title: 'organisms/MainOverlayPopup',
    component: MainOverlayPopup,
} as Meta

const Template: StoryFn<IMainOverlayPopup> = (args) => {
    return (
        <div className='relative h-[300px]'>
            <MainOverlayPopup {...args} className={'rounded-t-xl border bg-gray-300 p-4'} visible={args?.visible} />
        </div>
    )
}

export const DefaultMainOverlayPopup = Template.bind({})
DefaultMainOverlayPopup.storyName = 'Default'
DefaultMainOverlayPopup.args = {
    children: <p>Sample popup content</p>,
    visible: true,
}

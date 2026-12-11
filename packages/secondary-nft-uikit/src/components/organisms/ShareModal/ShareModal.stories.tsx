import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import { IShareModal, ShareModal } from './ShareModal'

export default {
    title: 'organisms/ShareModal',
    component: ShareModal,
} as Meta

const Template: StoryFn<IShareModal> = (args: IShareModal) => {
    const [visible, setVisible] = useState(false)

    return (
        <>
            <Button onClick={() => setVisible(!visible)} type='primary'>
                Open Modal
            </Button>
            <ShareModal {...args} onClose={() => setVisible(false)} visible={visible} />
        </>
    )
}

export const ShareModalDefault = Template.bind({})
ShareModalDefault.storyName = 'ShareModalDefault'
ShareModalDefault.args = {
    title: 'Share',
    text: 'https://example.com/nft/1',
    wordings: {
        buttonText: 'Copy',
    },
    onCopy: () => {
        alert('onCopy')
    },
}

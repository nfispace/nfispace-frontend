import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import { AnnouncementModal, IAnnouncementModalProps } from './AnnouncementModal'

export default {
    title: 'organisms/AnnouncementModal',
    component: AnnouncementModal,
    argTypes: {},
} as Meta

const Template: StoryFn<IAnnouncementModalProps> = (args) => {
    const [visible, setVisible] = useState(false)

    return (
        <>
            <Button onClick={() => setVisible(true)} type='secondary'>
                Click to open AnnouncementModal
            </Button>
            <AnnouncementModal
                {...args}
                onCloseAnnouncement={(isChecked, id) => {
                    args.onCloseAnnouncement?.(isChecked, id)
                    setVisible(false)
                }}
                visible={visible}
            />
        </>
    )
}

export const DefaultAnnouncementModal = Template.bind({})
DefaultAnnouncementModal.storyName = 'AnnouncementModal'
DefaultAnnouncementModal.args = {
    title: 'Announcement',
    id: 'announcement-1',
    name: 'Sample collection',
    description: 'A new sample collection is now live. Explore the collection and discover new items.',
    image: 'https://placehold.co/800x450.png',
    link: 'https://example.com',
    onCloseAnnouncement: (isChecked, id) => {
        console.log('close announcement', { isChecked, id })
    },
    onClickCheckbox: (checked, modalId) => {
        console.log('checkbox', { checked, modalId })
    },
    wordings: {
        buttonText: 'Explore Collection',
        checkBlockText: 'Don’t show this again',
    },
}

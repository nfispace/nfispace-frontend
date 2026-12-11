import { render } from '@testing-library/react'
import { vi } from 'vitest'

import { AnnouncementModal } from './AnnouncementModal'

test('Announcement Modal renders correctly', async () => {
    const { container } = render(
        <AnnouncementModal
            description={
                'We are thrilled to announce the opening of NFI Space on 22 NOV! This platform is designed to empower NFT collectors, provide a seamless experience for buying and selling, offer, transfer and discover unique digital assets.'
            }
            id={'announcement-modal'}
            image={''}
            link={'/'}
            name={'Welcome To NFISpace'}
            onCloseAnnouncement={() => {}}
            title='Welcome To NFISpace'
            visible={true}
            wordings={{
                buttonText: 'Explore Collection',
                checkBlockText: 'Don’t show this again',
            }}
        />,
    )
    await vi.dynamicImportSettled()
    expect(container).toMatchSnapshot()
})

import { render } from '@testing-library/react'

import TosAndPrivacyNoticeModal from './TosAndPrivacyNoticeModal'

test('TosAndPrivacyNoticeModal renders correctly', async () => {
    const { container } = render(
        <TosAndPrivacyNoticeModal
            detail={''}
            latestDateEdit={''}
            onClickSubmit={() => {}}
            wordings={{
                title: '',
                latestDateEdit: '',
                checkboxText: '',
                submitButton: '',
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

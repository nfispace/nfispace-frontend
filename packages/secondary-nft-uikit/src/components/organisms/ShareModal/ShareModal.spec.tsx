import { render } from '@testing-library/react'

import { ShareModal } from './ShareModal'

test('ShareModal renders correctly', async () => {
    const { container } = render(
        <ShareModal
            onCopy={() => {}}
            text={''}
            wordings={{
                buttonText: '',
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

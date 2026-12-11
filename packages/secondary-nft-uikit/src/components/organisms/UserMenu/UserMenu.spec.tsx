import { render } from '@testing-library/react'

import UserMenu from './UserMenu'

test('UserMenu renders correctly', async () => {
    const { container } = render(
        <UserMenu
            onClickMyNFT={() => {}}
            onCopy={() => {}}
            onDisconnect={() => {}}
            tokenUrlImage='test'
            walletAddress={'0x1'}
            wordings={{
                copy: '',
                disconnect: '',
                myNft: '',
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

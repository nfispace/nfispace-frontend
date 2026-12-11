import { render } from '@testing-library/react'

import { ConnectWalletModal } from './ConnectWalletModal'

test('ConnectWalletModal renders correctly', async () => {
    const { container } = render(
        <ConnectWalletModal
            isOpen={false}
            onClose={() => {}}
            wallets={[
                {
                    name: 'Metamask',
                    icon: <div></div>,
                    isInstalled: true,
                    onClick: () => {},
                    wording: 'Metamask',
                },
            ]}
            wordings={{
                title: '',
                conditionLogin: '',
                install: 'install',
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

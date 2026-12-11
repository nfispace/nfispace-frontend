import { render } from '@testing-library/react'
import { vi } from 'vitest'

import { ConnectWalletLoadingModal } from './ConnectWalletLoadingModal'

test('ConnectWalletLoadingModal renders correctly', async () => {
    const { container } = render(
        <ConnectWalletLoadingModal
            onClickBack={() => {}}
            type='okx'
            wordings={{
                button: '',
                description: '',
            }}
        />,
    )
    await vi.dynamicImportSettled()
    expect(container).toMatchSnapshot()
})

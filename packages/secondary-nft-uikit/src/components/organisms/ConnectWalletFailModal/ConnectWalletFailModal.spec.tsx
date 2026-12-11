import { render } from '@testing-library/react'
import { vi } from 'vitest'

import { ConnectWalletFailModal } from './ConnectWalletFailModal'

test('ConnectWalletFailModal renders correctly', async () => {
    const { container } = render(
        <ConnectWalletFailModal
            onClickBack={() => {}}
            onClickRetry={() => {}}
            type='okx'
            wordings={{
                button: '',
                description: '',
                header: '',
            }}
        />,
    )
    await vi.dynamicImportSettled()
    expect(container).toMatchSnapshot()
})

import { render } from '@testing-library/react'
import { vi } from 'vitest'

import { TransferModal } from './TransferModal'

test('TransferModal renders correctly', async () => {
    const flags = 'gm'
    const pattern = '^[0-9]{0,7}([.][0-9]{0,2})?$'
    const pricePattern = new RegExp(pattern, flags)

    const { container } = render(
        <TransferModal
            nftDetail={{
                name: '',
                collectionName: undefined,
                src: '',
                srcType: 'IMAGE',
                isVerify: undefined,
                ownedTotal: 0,
                nftType: undefined,
            }}
            onClose={() => {}}
            onSubmit={() => {}}
            regExp={pricePattern}
            visible={false}
            walletAddressCurrentUser={''}
            wordings={{
                title: '',
                transferTo: '',
                cancelButton: undefined,
                walletPlaceholder: '',
                submitButton: '',
                quantity: '',
                available: '',
            }}
        />,
    )
    await vi.dynamicImportSettled()
    expect(container).toMatchSnapshot()
})

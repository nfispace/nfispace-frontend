import { render } from '@testing-library/react'
import { vi } from 'vitest'

import { ListingModal } from './ListingModal'

test('ListingModal renders correctly', async () => {
    const { container } = render(
        <ListingModal
            currencyList={[]}
            nftDetail={{
                name: '',
                collectionName: undefined,
                src: '',
                srcType: 'IMAGE',
                isVerify: undefined,
                ownedTotal: 0,
                royaltyFee: 0,
                platformFee: 0,
                nftType: undefined,
            }}
            onClose={() => {}}
            onSubmit={() => {}}
            termAndConditionLink={''}
            visible={false}
            wordings={{
                title: '',
                available: undefined,
                setPrice: undefined,
                quantity: undefined,
                duration: undefined,
                expireDate: undefined,
                summary: '',
                listingPrice: undefined,
                platformFee: undefined,
                royaltyFee: undefined,
                totalEarning: undefined,
                agree: undefined,
                cancelButton: undefined,
                submitButton: '',
                alertValidPrice: undefined,
            }}
        />,
    )
    await vi.dynamicImportSettled()
    expect(container).toMatchSnapshot()
})

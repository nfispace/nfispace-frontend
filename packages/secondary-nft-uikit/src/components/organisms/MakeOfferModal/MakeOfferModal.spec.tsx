import { render } from '@testing-library/react'

import { MakeOfferModal } from './MakeOfferModal'

test('MakeOfferModal renders correctly', async () => {
    const { container } = render(
        <MakeOfferModal
            currencyList={[]}
            disableSubmit={false}
            nftDetail={{
                name: '',
                collectionName: undefined,
                src: '',
                srcType: 'IMAGE',
                isVerify: undefined,
            }}
            onClose={() => {}}
            onSubmit={() => {}}
            termConditionLink={''}
            visible={false}
            wordings={{
                title: '',
                setPrice: undefined,
                quantity: undefined,
                duration: undefined,
                expireDate: undefined,
                total: undefined,
                cancelButton: undefined,
                walletBalance: undefined,
                submitButton: '',
                agree: undefined,
                alertValidPrice: undefined,
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

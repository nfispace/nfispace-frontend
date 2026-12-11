import { render } from '@testing-library/react'

import { MintModal } from './MintModal'

test('MintModal renders correctly', async () => {
    const { container } = render(
        <MintModal
            amount={0}
            collectionName={''}
            dropImage={''}
            dropName={''}
            isBalanceInsufficient={false}
            mintingFee={'0'}
            mintingFeeCurrency={''}
            onClose={() => {}}
            onSubmit={() => {}}
            termAndConditionLink={''}
            totalPrice={'0'}
            totalPriceCurrency={''}
            wordings={{
                amount: '',
                mintingPrice: '',
                agreement: '',
                cancel: '',
                mint: '',
                mintingFee: '',
                insufficientBalance: '',
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

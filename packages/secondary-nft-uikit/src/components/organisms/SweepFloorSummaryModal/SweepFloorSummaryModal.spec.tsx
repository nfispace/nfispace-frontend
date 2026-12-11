import { render } from '@testing-library/react'

import { SweepFloorSummaryModal } from './SweepFloorSummaryModal'

test('SweepFloorSummaryModal renders correctly', async () => {
    const { container } = render(
        <SweepFloorSummaryModal
            isBalanceInsufficient={false}
            nftList={[]}
            onSubmit={() => {}}
            termAndConditionLink=''
            total={{ price: 25.74, currency: 'WETH' }}
            wordings={{
                floorPrice: '',
                items: '',
                total: '',
                agree: '',
                buy: '',
                cancel: '',
                insufficientBalance: '',
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

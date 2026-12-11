import { render } from '@testing-library/react'

import { SweepFloorSuccessModal } from './SweepFloorSuccessModal'

test('SweepFloorSuccessModal renders correctly', async () => {
    const { container } = render(
        <SweepFloorSuccessModal
            nftList={[]}
            onViewItem={() => {}}
            txHash=''
            wordings={{ youReceived: '', transaction: '', close: '', viewMyNft: '', buyNftPartialFail: '' }}
        />,
    )
    expect(container).toMatchSnapshot()
})

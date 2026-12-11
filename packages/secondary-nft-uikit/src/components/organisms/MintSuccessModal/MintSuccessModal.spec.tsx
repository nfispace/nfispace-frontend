import { render } from '@testing-library/react'

import { MintSuccessModal } from './MintSuccessModal'

test('MintSuccessModal renders correctly', async () => {
    const { container } = render(
        <MintSuccessModal
            collectionLink={''}
            itemCount={0}
            onViewItem={() => {}}
            tokenReceiveImage={''}
            wordings={{
                mintComplete: '',
                dropSingleNftReceived: '',
                dropMultiNftReceived: '',
                dropMintSuccessfulDesc: '',
                viewNft: 'View Nft',
                viewNfts: 'View Nfts',
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

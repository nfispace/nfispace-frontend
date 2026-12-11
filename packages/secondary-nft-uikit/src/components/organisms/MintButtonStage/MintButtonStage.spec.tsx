import { render } from '@testing-library/react'

import MintButtonStage from './MintButtonStage'

test('MintButtonStage renders correctly', async () => {
    const { container } = render(
        <MintButtonStage
            disabledMintButton={false}
            dropStatus='MINTING_NOW'
            estimate={{
                price: '0',
                currency: '',
            }}
            isEligible={true}
            isLimit={false}
            isLoggedIn={false}
            maxMintAmount={1}
            mint={{
                price: '0',
                currency: '',
                amount: 1,
                remaining: 0,
                limit: 0,
            }}
            onChangeMintingAmount={() => {}}
            onClickMint={() => {}}
            onClickViewCollection={() => {}}
            tokenStandard={''}
            wordings={{
                mintingNowTitle: '',
                tokenStandard: '',
                mintPrice: '',
                mintSoldOut: '',
                mintSoldOutescription: '',
                mintEnd: '',
                mintEndDescription: '',
                connectWalletButton: '',
                mintButton: '',
                viewCollectionButton: '',
                notEligible: '',
                remainingQuota: '',
                mintDurationEnded: '',
                mintStart: '',
                allItemMinted: '',
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

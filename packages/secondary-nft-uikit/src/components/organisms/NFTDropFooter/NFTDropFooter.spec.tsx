import { render } from '@testing-library/react'
import { expect, test, vi } from 'vitest'

import NFTDropFooter from './NFTDropFooter'

test('NFTDropFooter renders correctly', () => {
    const { container } = render(
        <NFTDropFooter
            disabledMintButton={false}
            maxMintAmount={5}
            mint={{ price: '0.1', currency: 'ETH', amount: 1, remaining: 10 }}
            onChangeMintingAmount={vi.fn()}
            onClickMint={vi.fn()}
            wordings={{ mint: 'Mint', mintPrice: 'Mint price' }}
        />,
    )
    expect(container).toMatchSnapshot()
})

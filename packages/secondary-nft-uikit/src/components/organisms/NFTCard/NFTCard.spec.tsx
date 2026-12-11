import { render } from '@testing-library/react'

import { NFTCard } from './NFTCard'

test('NFTCard renders correctly', async () => {
    const { container } = render(
        <NFTCard
            detail={{
                totalSupply: undefined,
                tokenNo: '',
                nftId: '',
                image: '',
                name: '',
                listing: false,
                isVerify: false,
                price: undefined,
                rarity: 'normal',
                listId: '',
                nftType: '721',
                listRemain: 0,
            }}
            wordings={{
                label: '',
                price: '',
                lastSales: '',
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

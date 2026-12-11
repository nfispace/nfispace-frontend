import { render } from '@testing-library/react'

import MintSchedule from './MintSchedule'

test('MintSchedule renders correctly', async () => {
    const { container } = render(
        <MintSchedule
            dropEventRound={[]}
            dropStatus='UPCOMING'
            isLoggedIn={false}
            nftDropWhitelistAddressItem={[]}
            publicRoundRemaining={0}
            wordings={{
                title: '',
                mintPrice: '',
                limitPerWallet: '',
                publicSchedule: '',
                ended: '',
                eligible: '',
                notEligible: '',
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

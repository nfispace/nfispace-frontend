import { render } from '@testing-library/react'

import { MainNftModal } from './MainNftModal'

test('MainNftModal renders correctly', async () => {
    const { container } = render(
        <MainNftModal
            description={''}
            image={''}
            name={''}
            onClickPrimaryButton={() => {}}
            wordings={{
                primaryButtonText: '',
                secondaryButtonText: '',
                insufficientBalanceText: undefined,
            }}
        />,
    )
    expect(container).toMatchSnapshot()
})

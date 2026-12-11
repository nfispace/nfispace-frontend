import { render } from '@testing-library/react'

import NFTShowcase from './NFTShowcase'

test('NFTShowcase renders correctly', async () => {
    const { container } = render(<NFTShowcase images={[]} />)
    expect(container).toMatchSnapshot()
})

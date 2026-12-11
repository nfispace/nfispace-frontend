import { render } from '@testing-library/react'

import { MainTable } from './MainTable'

test('MainTable renders correctly', async () => {
    const { container } = render(<MainTable data={[]} header={[]} itemPerPage={0} numberRow={0} totalData={0} />)
    expect(container).toMatchSnapshot()
})

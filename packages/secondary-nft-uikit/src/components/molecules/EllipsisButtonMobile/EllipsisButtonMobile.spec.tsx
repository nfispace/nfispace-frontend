import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import EllipsisButtonMobile from './EllipsisButtonMobile'

describe('molecules/EllipsisButtonMobile', () => {
    it('matches snapshot', () => {
        const props = {
            listItem: {
                wordings: { label: 'Option 1' },
            },
        }
        const { container } = render(<EllipsisButtonMobile {...props} />)
        expect(container).toMatchSnapshot()
    })
})

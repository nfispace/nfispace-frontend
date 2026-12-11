import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import InstallBadge from './InstallBadge'

describe('atoms/InstallBadge', () => {
    it('shows the install wording', () => {
        render(<InstallBadge wordings={{ install: 'Install' }} />)
        expect(screen.getByText('Install')).toBeInTheDocument()
    })

    it('passes through the aria label and test id', () => {
        render(<InstallBadge ariaLabel='install-badge' dataTestID={{ InstallBadge: 'badge' }} wordings={{ install: 'Install' }} />)
        expect(screen.getByTestId('badge')).toHaveAttribute('aria-label', 'install-badge')
    })
})

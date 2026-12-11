import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vitest } from 'vitest'

import ButtonWithCart, { IButtonWithCartProps } from './ButtonWithCart'

describe('atoms/ButtonWithCart', () => {
    const props: IButtonWithCartProps = {
        ariaLabel: 'button-with-cart',
        id: 'button-with-cart-id',
        wordings: { label: 'Add to Cart', cartDisabled: '', tooltip: '' },
        onClick: vitest.fn(),
        disabled: false,
        customHeight: 'h-12',
        customWidth: 'w-48',
    }

    it('renders the label correctly', () => {
        render(<ButtonWithCart {...props} />)
        expect(screen.getByText(props.wordings.label)).toBeInTheDocument()
    })

    it('style label correctly', () => {
        render(<ButtonWithCart {...props} />)
        expect(screen.getByText(props.wordings.label)).toHaveClass(
            'typo-body2-semi whitespace-nowrap text-colors-text-on-brand',
        )
    })

    it('applies correct aria-label and id', () => {
        render(<ButtonWithCart {...props} />)
        expect(buttonWithCart()[0]).toHaveAttribute('aria-label', props.ariaLabel)
        expect(buttonWithCart()[0]).toHaveAttribute('id', props.id)
    })

    it('calls onClick when clicked', async () => {
        render(<ButtonWithCart {...props} />)
        const button = screen.getByRole('button', { name: props.wordings.label })
        await fireEvent.click(button)
        expect(props.onClick).toHaveBeenCalled()
    })

    it('is disabled when disabled is true', () => {
        render(<ButtonWithCart {...props} disabled={true} />)
        const button = screen.getByRole('button', { name: props.wordings.label })
        expect(button).toBeDisabled()
    })

    it('applies custom height and width', () => {
        render(<ButtonWithCart {...props} />)
        expect(buttonWithCart()[0]).toHaveClass(props.customHeight as string)
        expect(buttonWithCart()[0]).toHaveClass(props.customWidth as string)
    })

    it('matches snapshot', () => {
        const { container } = render(<ButtonWithCart {...props} />)
        expect(container).toMatchInlineSnapshot(`
          <div>
            <div
              aria-label="button-with-cart"
              class="w-48 h-12 group relative flex rounded-radius-4xl hover:gradient-02"
              data-testid="container-button-with-cart"
              id="button-with-cart-id"
            >
              <button
                class="relative flex h-full w-full items-center justify-center truncate rounded-radius-4xl px-spacing-xl py-spacing-md shadow-shadow-xs bg-colors-component-buttons-primary-background group-hover:gradient-02"
              >
                <span
                  class="typo-body2-semi whitespace-nowrap text-colors-text-on-brand"
                >
                  Add to Cart
                </span>
              </button>
              <div
                class="absolute right-0 top-0 z-10 h-full rounded-r-radius-4xl"
              >
                <button
                  class="h-full w-[70px] rounded-r-radius-4xl border-colors-text-on-brandp-spacing-md flex items-center justify-center border-l"
                >
                  <div
                    class="-translate-x-[1px] translate-y-[1px]"
                  >
                    <svg
                      data-testid="cart-icon"
                      height="24"
                      viewBox="0 0 19 16"
                      width="18"
                    >
                      <path
                        d="M3 0C3.34375 0 3.65625 0.28125 3.71875 0.625L3.78125 1H16.9062C17.5625 1 18.0625 1.65625 17.875 2.28125L16.1875 8.28125C16.0625 8.71875 15.6875 9 15.2188 9H5.3125L5.59375 10.5H15.25C15.6562 10.5 16 10.8438 16 11.25C16 11.6875 15.6562 12 15.25 12H4.96875C4.625 12 4.3125 11.75 4.25 11.4062L2.375 1.5H0.75C0.3125 1.5 0 1.1875 0 0.75C0 0.34375 0.3125 0 0.75 0H3ZM4 14.5C4 13.6875 4.65625 13 5.5 13C6.3125 13 7 13.6875 7 14.5C7 15.3438 6.3125 16 5.5 16C4.65625 16 4 15.3438 4 14.5ZM16 14.5C16 15.3438 15.3125 16 14.5 16C13.6562 16 13 15.3438 13 14.5C13 13.6875 13.6562 13 14.5 13C15.3125 13 16 13.6875 16 14.5Z"
                        fill="var(--colors-text-on-brand)"
                      />
                    </svg>
                  </div>
                </button>
              </div>
            </div>
          </div>
        `)
    })
})

const buttonWithCart = () => screen.getAllByTestId('container-button-with-cart')

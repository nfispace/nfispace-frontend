import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Accordion } from './Accordion'

describe('molecules/Accordion', () => {
    const title = 'TITLE'
    const children = <div>This is the accordion content.</div>

    describe('Accordion functional', () => {
        it('renders the title correctly', () => {
            render(
                <Accordion isShow={false} label={title}>
                    {children}
                </Accordion>,
            )
            expect(screen.getByText(title)).toBeInTheDocument()
        })

        it('hides the content when isShow is false', () => {
            render(
                <Accordion isShow={false} label={title}>
                    {children}
                </Accordion>,
            )
            expect(screen.queryByText('This is the accordion content.')).not.toBeInTheDocument()
        })

        it('shows the content when isShow is true', () => {
            render(
                <Accordion isShow={true} label={title}>
                    {children}
                </Accordion>,
            )
            expect(screen.getByText('This is the accordion content.')).toBeInTheDocument()
        })

        it('matches snapshot when isShow is false', () => {
            const { container } = render(
                <Accordion isShow={false} label={title}>
                    {children}
                </Accordion>,
            )
            expect(container).toMatchInlineSnapshot(`
              <div>
                <div
                  class="flex w-full flex-col rounded-xl transition-all undefined"
                  data-testid="accordion"
                >
                  <div
                    class="mb-0 flex cursor-pointer items-center justify-between transition-all ease-in-out"
                  >
                    <div
                      class="flex grow flex-col undefined"
                    >
                      <span
                        class="typo-body2-semi text-colors-text-primary"
                      >
                        TITLE
                      </span>
                    </div>
                    <div
                      class="flex shrink-0 cursor-pointer items-center justify-start gap-4 transition ease-in-out"
                    >
                      <svg
                        aria-hidden="true"
                        class="svg-inline--fa fa-chevron-down text-colors-text-secondary"
                        data-icon="chevron-down"
                        data-prefix="fas"
                        focusable="false"
                        font-weight="900"
                        role="img"
                        viewBox="0 0 512 512"
                        width="12"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                  </div>
                  <div
                    class="w-full "
                  />
                  <div
                    class="w-full flex-wrap transition-all  min-h-0"
                  />
                </div>
              </div>
            `)
        })

        it('matches snapshot when isShow is true', () => {
            const { container } = render(
                <Accordion isShow={true} label={title}>
                    {children}
                </Accordion>,
            )
            expect(container).toMatchInlineSnapshot(`
              <div>
                <div
                  class="flex w-full flex-col rounded-xl transition-all undefined"
                  data-testid="accordion"
                >
                  <div
                    class="mb-4 flex cursor-pointer items-center justify-between transition-all ease-in-out"
                  >
                    <div
                      class="flex grow flex-col undefined"
                    >
                      <span
                        class="typo-body2-semi text-colors-text-primary"
                      >
                        TITLE
                      </span>
                    </div>
                    <div
                      class="flex shrink-0 cursor-pointer items-center justify-start gap-4 transition ease-in-out"
                    >
                      <svg
                        aria-hidden="true"
                        class="svg-inline--fa fa-chevron-up text-colors-text-secondary"
                        data-icon="chevron-up"
                        data-prefix="fas"
                        focusable="false"
                        font-weight="900"
                        role="img"
                        viewBox="0 0 512 512"
                        width="12"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M233.4 105.4c12.5-12.5 32.8-12.5 45.3 0l192 192c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L256 173.3 86.6 342.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l192-192z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                  </div>
                  <div
                    class="w-full  border-b"
                  />
                  <div
                    class="w-full flex-wrap transition-all pt-4"
                  >
                    <div>
                      This is the accordion content.
                    </div>
                  </div>
                </div>
              </div>
            `)
        })
    })

    describe('Accordion style', () => {
        it('renders the title with correct styles', () => {
            render(
                <Accordion isShow={false} label={title}>
                    {children}
                </Accordion>,
            )
            const titleElement = screen.getByText(title)
            expect(titleElement).toHaveClass('typo-body2-semi text-colors-text-primary')
        })

        it('renders the title with correct styles when labelClass is provided', () => {
            const labelClass = 'text-red-500 font-bold'
            render(
                <Accordion isShow={false} label={title} labelClass={labelClass}>
                    {children}
                </Accordion>,
            )
            const titleElement = screen.getByText(title)
            expect(titleElement).toHaveClass(labelClass) // Check if the label has the provided labelClass
        })
    })
})

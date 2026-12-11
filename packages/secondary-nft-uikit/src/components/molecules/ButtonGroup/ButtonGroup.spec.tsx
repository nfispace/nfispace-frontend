import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vitest } from 'vitest'

import ButtonGroup, { IButtonGroupProps } from './ButtonGroup'

describe('molecules/ButtonGroup', () => {
    const props: IButtonGroupProps = {
        tabs: [
            { name: 'Tab 1', key: 'tab1' },
            { name: 'Tab 2', key: 'tab2' },
        ],
        activeTab: 'tab1',
        onChange: vitest.fn(),
        tabsWidthClassName: 'w-1/2',
    }

    describe('ButtonGroup functional', () => {
        it('renders tabs correctly', () => {
            render(<ButtonGroup {...props} />)
            expect(screen.getByText('Tab 1')).toBeInTheDocument()
            expect(screen.getByText('Tab 2')).toBeInTheDocument()
        })

        it('highlights the active tab', () => {
            render(<ButtonGroup {...props} />)
            const activeTab = screen.getByText('Tab 1')
            expect(activeTab).toHaveClass(
                'bg-colors-foreground-white text-colors-text-primary shadow-[0_0_0_4px_#98A2B324,0_1px_2px_0_#1018280F,0_1px_3px_0_#1018281A] focus:shadow-[0_0_0_4px_#98A2B324,0_1px_2px_0_#1018280F,0_1px_3px_0_#1018281A]',
            )
        })

        it('calls onChange when a tab is clicked', async () => {
            render(<ButtonGroup {...props} />)
            const tab2 = screen.getByText('Tab 2')
            await fireEvent.click(tab2)
            expect(props.onChange).toHaveBeenCalledWith(props.tabs[1])
        })

        it('disables all tabs when disabled is true', () => {
            render(<ButtonGroup {...props} disabled={true} />)
            const tab1 = screen.getByText('Tab 1')
            const tab2 = screen.getByText('Tab 2')
            expect(tab1).toBeDisabled()
            expect(tab2).toBeDisabled()
        })

        it('applies tabsWidthClassName to tabs', () => {
            render(<ButtonGroup {...props} />)
            const tab1 = screen.getByText('Tab 1')
            expect(tab1).toHaveClass(props.tabsWidthClassName as string)
        })

        it('matches snapshot for BUTTON type', () => {
            const { container } = render(<ButtonGroup {...props} type='BUTTON' />)
            expect(container).toMatchInlineSnapshot(`
              <div>
                <div
                  class="flex items-center justify-start gap-2 flex-wrap"
                >
                  <button
                    class="bg-colors-component-buttons-primary-background text-colors-text-on-brand  typo-body3-med h-8 min-w-16 rounded-full px-2 py-1 cursor-pointer"
                    value="tab1"
                  >
                    Tab 1
                  </button>
                  <button
                    class="bg-colors-background-secondary text-colors-text-primary  typo-body3-med h-8 min-w-16 rounded-full px-2 py-1 cursor-pointer"
                    value="tab2"
                  >
                    Tab 2
                  </button>
                </div>
              </div>
            `)
        })

        it('matches snapshot for TAB type', () => {
            const { container } = render(<ButtonGroup {...props} type='TAB' />)
            expect(container).toMatchInlineSnapshot(`
              <div>
                <div
                  class="z-10 flex w-full flex-1 flex-nowrap items-start justify-start gap-4 border-b border-b-colors-border-primary flex-wrap"
                >
                  <button
                    class="typo-body3-semi relative flex h-8 w-1/2 items-start justify-center mobile:w-full text-colors-text-primary"
                    value="tab1"
                  >
                    Tab 1
                    <div
                      class="gradient-02 absolute -bottom-[1px] h-[2px] w-full"
                    />
                  </button>
                  <button
                    class="typo-body3-semi relative flex h-8 w-1/2 items-start justify-center mobile:w-full text-colors-text-secondary"
                    value="tab2"
                  >
                    Tab 2
                  </button>
                </div>
              </div>
            `)
        })

        it('matches snapshot for DEFAULT type', () => {
            const { container } = render(<ButtonGroup {...props} type='DEFAULT' />)
            expect(container).toMatchInlineSnapshot(`
              <div>
                <div
                  class="flex w-max gap-spacing-xs rounded-radius-lg border border-colors-component-buttons-secondary-border bg-colors-component-buttons-primary-foreground p-[3px] flex-wrap"
                >
                  <button
                    class="w-1/2 typo-body3-med flex h-9  items-center justify-center rounded-radius-sm px-spacing-lg py-spacing-md hover:bg-colors-foreground-white hover:shadow-shadow-sm focus:bg-colors-foreground-white
                                      bg-colors-foreground-white text-colors-text-primary shadow-[0_0_0_4px_#98A2B324,0_1px_2px_0_#1018280F,0_1px_3px_0_#1018281A] focus:shadow-[0_0_0_4px_#98A2B324,0_1px_2px_0_#1018280F,0_1px_3px_0_#1018281A]"
                    value="tab1"
                  >
                    Tab 1
                  </button>
                  <button
                    class="w-1/2 typo-body3-med flex h-9  items-center justify-center rounded-radius-sm px-spacing-lg py-spacing-md hover:bg-colors-foreground-white hover:shadow-shadow-sm focus:bg-colors-foreground-white
                                      text-colors-text-secondary"
                    value="tab2"
                  >
                    Tab 2
                  </button>
                </div>
              </div>
            `)
        })
    })
})

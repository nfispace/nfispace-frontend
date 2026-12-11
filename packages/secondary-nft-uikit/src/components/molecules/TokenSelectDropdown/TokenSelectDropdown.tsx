import React, { useState } from 'react'

import useClickOutside from '../../../hooks/useClickOutside'
import { ChevronDownIcon } from '../../atoms/Icons/ChevronDownIcon'

export interface ITokenSelectOption {
    key: string
    name: string
    icon?: React.ReactNode
}

export interface ITokenSelectDropdownProps {
    /** selected option key */
    value: string
    options: Array<ITokenSelectOption>
    onChange: (key: string) => void
    /** side the option list opens on, relative to the trigger */
    placement?: 'top' | 'bottom'
    /** trigger content rendered before the chevron (e.g. `6.8 WETH`) */
    label: React.ReactNode
    chevronSize?: number
    dataTestID?: {
        trigger?: string
        option?: string
    }
}

export const TokenSelectDropdown = (props: ITokenSelectDropdownProps) => {
    const { value, options, onChange, placement = 'bottom', label, chevronSize = 16, dataTestID } = props
    const [isOpen, setIsOpen] = useState(false)
    const containerRef = useClickOutside<HTMLDivElement>({ handler: () => setIsOpen(false), isEnabled: isOpen })

    return (
        <div className='relative inline-flex' ref={containerRef}>
            <button
                className='flex cursor-pointer items-center gap-1'
                data-testid={dataTestID?.trigger}
                onClick={() => setIsOpen((o) => !o)}
                type='button'
            >
                {label}
                {/* single rotated icon: ChevronUpIcon renders taller than ChevronDownIcon at the
                    same size prop, which made the row (and the modal) grow while open */}
                <span className={`inline-flex transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDownIcon color='var(--colors-text-primary)' size={chevronSize} />
                </span>
            </button>
            {/* kept mounted so both open and close transitions can play */}
            <div
                className={`absolute right-0 z-50 flex min-w-[100px] flex-col rounded-radius-md border border-colors-border-tertiary bg-colors-background-tertiary py-spacing-xs shadow-shadow-sm transition-all duration-150 ease-out ${
                    placement === 'top' ? 'bottom-full mb-1 origin-bottom-right' : 'top-full mt-1 origin-top-right'
                } ${
                    isOpen
                        ? 'visible translate-y-0 scale-100 opacity-100'
                        : `invisible pointer-events-none scale-95 opacity-0 ${
                              placement === 'top' ? 'translate-y-1' : '-translate-y-1'
                          }`
                }`}
            >
                {options?.map((option) => (
                    <button
                        className={`flex h-10 w-full cursor-pointer items-center gap-2 px-spacing-xl transition-colors duration-100 hover:bg-white/5 ${
                            option.key === value ? 'bg-white/10' : ''
                        }`}
                        data-testid={dataTestID?.option}
                        key={`token-select-${option.key}`}
                        onClick={() => {
                            onChange(option.key)
                            setIsOpen(false)
                        }}
                        tabIndex={isOpen ? 0 : -1}
                        type='button'
                    >
                        {option.icon}
                        <span className='typo-body3-med text-colors-text-primary'>{option.name}</span>
                    </button>
                ))}
            </div>
        </div>
    )
}

export default TokenSelectDropdown

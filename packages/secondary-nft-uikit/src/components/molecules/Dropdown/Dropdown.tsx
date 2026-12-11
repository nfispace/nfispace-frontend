import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

import useClickOutside from '../../../hooks/useClickOutside'

const ArrowDownIcon = dynamic(() => import('../../atoms/Icons/ArrowDownIcon/ArrowDownIcon'))
const ChevronDownIcon = dynamic(() => import('../../atoms/Icons/ChevronDownIcon/ChevronDownIcon'))
const UpDownIcon = dynamic(() => import('../../atoms/Icons/UpDownIcon/UpDownIcon'))
const Drawer = dynamic(() => import('../Drawer/Drawer'), { ssr: false })

export interface IDropdownItem {
    key: string
    name: string
    icon?: JSX.Element
}

export interface IDropdownProps {
    defaultValue?: string | IDropdownItem
    arrowType?: 'arrow' | 'chevron'
    arrowSize?: number
    arrowColor?: string
    colorType?: 'primary' | 'tertiary'
    options: IDropdownItem[]
    drawerTitle?: string
    placeHolder?: string
    label?: string
    /**
     * default
     * w-[324px]
     */
    widthClass?: string
    /**
     * default
     * h-12
     */
    heightClass?: string
    iconColor?: string
    withDrawer?: boolean

    onChange: (option: { key: any; name: string }) => void
    widthFull?: boolean
    valueTextClassName?: string
    optionTextClassName?: string
    dataTestID?: {
        optionDropdown?: string
        arrowDropdown?: string
        itemDropdown?: string
    }
    optionContainerClassName?: string
    optionSubContainerClassName?: string
    optionValueContainerClassName?: string
}

const Dropdown = (props: IDropdownProps) => {
    const {
        defaultValue,
        options,
        label,
        onChange,
        arrowSize = 24,
        colorType = 'primary',
        arrowType = 'arrow',
        widthClass,
        heightClass,
        iconColor,
        drawerTitle,
        withDrawer = false,
        valueTextClassName,
        optionTextClassName,
        dataTestID,
        optionContainerClassName,
        optionSubContainerClassName,
        optionValueContainerClassName,
        placeHolder = '',
    } = props

    const [isOpen, setIsOpen] = useState(false)
    const [currentValue, setCurrentValue] = useState<IDropdownItem | string>('')

    const handleClickOutside = () => {
        setIsOpen(false)
    }

    const divRef = useClickOutside<HTMLDivElement>({ handler: handleClickOutside, isEnabled: isOpen })

    const toggleDropdown = () => {
        setIsOpen((prevValue) => !prevValue)
    }

    const selectOption = (option: IDropdownItem) => {
        onChange(option)
        setCurrentValue(option)
        setIsOpen(false)
    }

    useEffect(() => {
        setCurrentValue(defaultValue || placeHolder)
    }, [defaultValue])

    return (
        <div className={`relative flex h-max flex-col gap-spacing-md ${widthClass}`} ref={divRef}>
            {/* Label of dropdown */}
            {label && (
                <div
                    className={`typo-body3-semi h-max w-full text-colors-text-primary ${
                        withDrawer ? 'hidden desktop:block' : ''
                    }`}
                >
                    {label}
                </div>
            )}
            {/* Input */}
            <div
                className={`${
                    withDrawer ? 'hidden desktop:flex' : 'flex'
                } cursor-pointer items-center justify-center gap-spacing-md rounded-radius-full border ${
                    colorType === 'primary'
                        ? 'border-colors-border-primary bg-colors-background-primary'
                        : 'border-colors-border-tertiary bg-colors-background-tertiary'
                } px-spacing-xl py-spacing-md ${widthClass ? widthClass : 'desktop:w-[324px]'} ${
                    heightClass ? heightClass : 'h-12'
                }`}
                data-testid={dataTestID?.optionDropdown}
                onClick={toggleDropdown}
            >
                <div
                    className={` w-full text-colors-text-primary ${
                        valueTextClassName ? valueTextClassName : 'typo-body3-reg'
                    }`}
                >
                    <div className='flex flex-row items-center gap-2'>
                        {typeof currentValue === 'string' ? (
                            <p className='truncate'>{currentValue}</p>
                        ) : (
                            <p className='truncate'>{currentValue?.name}</p>
                        )}
                    </div>
                </div>
                <div className={`transform duration-300 ${isOpen ? `rotate-180` : ``}`}>
                    {arrowType === 'arrow' && <ArrowDownIcon color={iconColor} size={arrowSize} />}
                    {arrowType === 'chevron' && <ChevronDownIcon color={iconColor} size={arrowSize} />}
                </div>
            </div>
            <button
                className={`flex h-10 min-w-[150px] items-center justify-center rounded-full bg-colors-background-secondary text-colors-text-tertiary ${
                    withDrawer ? 'block desktop:hidden' : 'hidden'
                }`}
                data-testid={dataTestID?.arrowDropdown}
                onClick={toggleDropdown}
            >
                <UpDownIcon />
            </button>
            {/* Options */}
            <div
                className={`absolute left-0 top-[60px] z-50 h-max w-full flex-col rounded-radius-md border ${
                    colorType === 'primary'
                        ? 'border-colors-border-secondary bg-colors-background-primary'
                        : 'border-colors-border-tertiary bg-colors-background-tertiary'
                }  py-spacing-xs shadow-shadow-sm ${withDrawer ? 'hidden desktop:flex' : 'flex'} ${
                    isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
                } transition-all duration-300 ease-out ${optionContainerClassName}`}
            >
                {options?.map((option: IDropdownItem, index: number) => {
                    return (
                        <div
                            className={`h-10 w-full cursor-pointer px-spacing-md py-spacing-xxs ${optionSubContainerClassName}`}
                            data-testid={dataTestID?.itemDropdown}
                            key={`dropdown-list-${option.key}-${index}`}
                            onClick={() => selectOption(option)}
                        >
                            <div
                                className={`rounded-radius-sm p-spacing-md ${
                                    colorType === 'primary'
                                        ? 'bg-colors-background-primary hover:bg-colors-background-secondary'
                                        : 'bg-colors-background-tertiary hover:bg-colors-background-primary'
                                } flex flex-row items-center gap-[6px] ${optionValueContainerClassName}`}
                            >
                                <div
                                    className={`gap-spacing-md text-nowrap px-spacing-xxs text-colors-text-primary disabled:text-colors-text-disable ${
                                        optionTextClassName ? optionTextClassName : 'typo-body3-reg'
                                    } truncate`}
                                >
                                    {option.name}
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
            {withDrawer && isOpen && (
                <Drawer
                    fullPage={false}
                    isShowBorderTitle={false}
                    isShowCloseButton
                    onClose={() => setIsOpen(false)}
                    title={drawerTitle}
                    visible={isOpen}
                >
                    <div className='mt-6 flex flex-col items-center gap-2'>
                        {options?.map((option: IDropdownItem, index: number) => {
                            return (
                                <div
                                    className='h-10 w-full cursor-pointer px-spacing-md py-spacing-xxs'
                                    key={`dropdown-list-${option.key}-${index}`}
                                    onClick={() => selectOption(option)}
                                >
                                    <div
                                        className={`rounded-radius-sm p-spacing-md ${
                                            colorType === 'primary'
                                                ? 'bg-colors-background-primary hover:bg-colors-background-secondary'
                                                : 'bg-colors-background-tertiary hover:bg-colors-background-primary'
                                        }`}
                                    >
                                        <div className='flex flex-row items-center gap-2'>
                                            {typeof currentValue === 'string' ? (
                                                <p className='truncate'>{currentValue}</p>
                                            ) : (
                                                <>
                                                    {currentValue?.icon && <div>{currentValue?.icon}</div>}
                                                    <p className='truncate'>{currentValue?.name}</p>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </Drawer>
            )}
        </div>
    )
}

export default Dropdown

import { faEllipsisH, faEllipsisV } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

const DropdownListItem = dynamic(() => import('../DropdownListItem/DropdownListItem'))

export interface IEllipsisButtonMobileProps {
    listItem:
        | {
              height?: string
              width?: string
              icon?: JSX.Element
              onClick?: () => void
              wordings: { label: string }
          }
        | {
              height?: string
              width?: string
              icon?: JSX.Element
              onClick?: () => void
              wordings: { label: string }
          }[]
    isBorder?: boolean
    widthClass?: string
    heightClass?: string
    isVertical?: boolean
    ellipsisColorClass?: string
}
const EllipsisButtonMobile = (props: IEllipsisButtonMobileProps) => {
    const { listItem, isBorder, widthClass, heightClass, isVertical, ellipsisColorClass } = props
    const dropdownRef = useRef<HTMLDivElement>(null)

    const [isOpen, setIsOpen] = useState(false)

    const handleToggleOption = () => {
        setIsOpen((prevState) => !prevState)
    }

    useEffect(() => {
        const handleClickOutside = (event: { target: any }) => {
            if (dropdownRef.current && !dropdownRef?.current?.contains(event?.target)) {
                setIsOpen(false)
                document.removeEventListener('mousedown', handleClickOutside)
            }
        }

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside)
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [dropdownRef, isOpen])

    return (
        <div
            className={`relative flex items-center justify-center ${
                isBorder ? 'rounded-radius-md border border-colors-component-buttons-secondary-border shadow-shadow-xs' : ''
            } ${widthClass ? widthClass : 'w-6'} ${heightClass ? heightClass : 'h-6'}`}
        >
            <FontAwesomeIcon
                className={`h-[14px] w-[14px] cursor-pointer ${
                    ellipsisColorClass ? ellipsisColorClass : 'text-colors-foreground-secondary'
                }`}
                icon={isVertical ? faEllipsisV : faEllipsisH}
                onClick={handleToggleOption}
            />
            {isOpen && (
                <div
                    className='absolute right-0 top-[32px] z-50 h-max w-max rounded-radius-md border bg-colors-background-primary py-spacing-xs shadow-shadow-sm'
                    ref={dropdownRef}
                >
                    {Array.isArray(listItem) ? (
                        listItem.map((item) => {
                            return (
                                <div key={'dropdown' + item.wordings.label}>
                                    <DropdownListItem
                                        height={item.height}
                                        icon={item.icon}
                                        onClick={() => {
                                            item?.onClick?.()
                                            setIsOpen(false)
                                        }}
                                        width={item.width}
                                        wordings={item.wordings}
                                    />
                                </div>
                            )
                        })
                    ) : (
                        <DropdownListItem
                            height={listItem.height}
                            icon={listItem.icon}
                            onClick={() => {
                                listItem?.onClick?.()
                                setIsOpen(false)
                            }}
                            width={listItem.width}
                            wordings={listItem.wordings}
                        />
                    )}
                </div>
            )}
        </div>
    )
}

export default EllipsisButtonMobile

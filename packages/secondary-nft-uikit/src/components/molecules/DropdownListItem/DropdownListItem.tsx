export interface IDropdownListItemProps {
    width?: string
    height?: string
    icon?: JSX.Element
    wordings: { label: string }
    disabled?: boolean
    onClick?: () => void
    listCss?: string
    dataTestID?: {
        button: string
    }
}

const DropdownListItem = (props: IDropdownListItemProps) => {
    const { width, height, listCss, icon, wordings, disabled, onClick, dataTestID } = props

    return (
        <button
            aria-label={`dropdown-list-item-${wordings.label}`}
            className={`${width ? width : `w-full min-w-[180px]`} ${
                height ? height : `h-10`
            } group flex cursor-pointer items-center justify-center px-spacing-md py-spacing-xxs disabled:pointer-events-none`}
            data-testid={dataTestID?.button}
            disabled={disabled}
            onClick={onClick}
            type='button'
        >
            <div
                className={`flex h-full w-full flex-row gap-spacing-lg rounded-radius-sm bg-colors-background-primary p-spacing-md hover:bg-colors-background-secondary ${listCss}`}
            >
                <div className='flex h-full w-full flex-row items-center justify-center gap-spacing-md'>
                    {icon && (
                        <div
                            className='flex min-h-5 min-w-5 items-center justify-center overflow-hidden group-disabled:opacity-50'
                            data-testid='dropdown-list-item-icon'
                        >
                            {icon}
                        </div>
                    )}
                    <div className='typo-body3-med w-full px-spacing-xxs text-start text-colors-text-primary group-disabled:text-colors-text-disable'>
                        {wordings.label}
                    </div>
                </div>
            </div>
        </button>
    )
}

export default DropdownListItem

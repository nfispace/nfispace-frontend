export interface IIconWithLabelProps {
    icon?: JSX.Element
    label?: JSX.Element
    className?: string
}

const IconWithLabel = (props: IIconWithLabelProps) => {
    const { icon, label, className } = props

    return (
        <div
            className={`${
                className ?? 'flex w-full cursor-pointer items-center justify-start gap-2 px-4 py-2 text-colors-text-primary'
            }`}
        >
            {icon ? icon : ''}
            {label ? label : ''}
        </div>
    )
}

export default IconWithLabel

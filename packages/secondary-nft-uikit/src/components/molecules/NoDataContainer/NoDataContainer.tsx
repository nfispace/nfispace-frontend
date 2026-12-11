import { NoDataIcon } from '../../atoms/Icons/NoDataIcon'

export interface INoDataContainerProps {
    wordings: {
        noData: string
    }
    width?: string
    height?: string
}

const NoDataContainer = (props: INoDataContainerProps) => {
    const { wordings, width, height } = props
    return (
        <div
            className={`${width ? width : `w-full`} ${
                height ? height : `h-max`
            } mt-4 flex min-h-[180px] flex-col items-center justify-center gap-spacing-xl p-spacing-xl`}
            data-testid='container'
        >
            <NoDataIcon data-testid='no-data-icon' size={80} />
            <p className='typo-body2-semi text-colors-text-primary'>{wordings?.noData}</p>
        </div>
    )
}

export default NoDataContainer

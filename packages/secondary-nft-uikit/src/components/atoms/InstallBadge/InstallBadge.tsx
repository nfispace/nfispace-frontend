export interface IInstallBadgeProps {
    ariaLabel?: string
    dataTestID?: {
        InstallBadge?: string
    }
    wordings: {
        install: string
    }
}

const InstallBadge = (props: IInstallBadgeProps) => {
    const { wordings, ariaLabel, dataTestID } = props

    return (
        <div
            aria-label={ariaLabel}
            className='typo-body3-med flex h-6 w-[72px] items-center justify-center rounded-radius-sm bg-[#252625] px-spacing-md text-[#91918F]'
            data-testid={dataTestID?.InstallBadge}
        >
            {wordings.install}
        </div>
    )
}

export default InstallBadge

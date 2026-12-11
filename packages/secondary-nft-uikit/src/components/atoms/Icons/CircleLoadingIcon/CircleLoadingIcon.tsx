export const CircleLoadingIcon = () => {
    return (
        <div
            className='gradient-02 relative flex h-12 w-12 animate-spin items-center justify-center rounded-full shadow-[0_2px_6px_0_#24C4A133]'
            data-testid='circle-loading-icon'
        >
            <div className='absolute -left-1 -top-1 h-6 w-6 bg-colors-component-buttons-secondary-foreground-hover'></div>
            <div className='h-10 w-10 rounded-full bg-colors-component-buttons-secondary-foreground-hover'></div>
        </div>
    )
}

export default CircleLoadingIcon

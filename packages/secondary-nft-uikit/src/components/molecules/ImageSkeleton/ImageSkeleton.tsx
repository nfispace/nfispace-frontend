interface IImageSkeletonProps {
    containerClassName?: string
}

const ImageSkeleton = (props: IImageSkeletonProps) => {
    const { containerClassName } = props

    return (
        <div
            className='md:space-y-0 md:space-x-8 md:flex md:items-center h-full w-full animate-pulse space-y-8 rtl:space-x-reverse'
            role='status'
        >
            <div
                className={`flex h-full w-full items-center justify-center rounded bg-gray-300 dark:bg-gray-700 ${containerClassName}`}
                data-testid='container'
            >
                <svg
                    aria-hidden='true'
                    className='h-10 w-10 text-gray-200 dark:text-gray-600'
                    fill='currentColor'
                    viewBox='0 0 20 18'
                    xmlns='http://www.w3.org/2000/svg'
                >
                    <path d='M18 0H2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2Zm-5.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm4.376 10.481A1 1 0 0 1 16 15H4a1 1 0 0 1-.895-1.447l3.5-7A1 1 0 0 1 7.468 6a.965.965 0 0 1 .9.5l2.775 4.757 1.546-1.887a1 1 0 0 1 1.618.1l2.541 4a1 1 0 0 1 .028 1.011Z' />
                </svg>
            </div>
        </div>
    )
}

export default ImageSkeleton

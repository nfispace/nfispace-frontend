export interface ISkeleton {
    type: 'circle' | 'square'
    className?: string
    height?: number
    active?: boolean
    size?: number
}

export const Skeleton = (props: ISkeleton) => {
    const { type, height, active, size, className = '' } = props

    const skeletonType = () => {
        switch (type) {
            case 'circle':
                return (
                    <div
                        className={className ? `${className} relative rounded-full` : 'rounded-full bg-zinc-800'}
                        data-testid='skeleton-circle'
                        style={{
                            height: size ? `${size}px` : '100%',
                            width: size ? `${size}px` : '100%',
                        }}
                    ></div>
                )
            default:
                return (
                    <div
                        className={className ? `bg-zinc-800 ${className} relative` : 'rounded-lg bg-zinc-800'}
                        data-testid='skeleton-square'
                        style={{
                            height: height ? `${height}px` : '100%',
                        }}
                    ></div>
                )
        }
    }
    return (
        <div className={`${active ? ' animate-pulse' : ''}`} data-testid='skeleton-container'>
            {skeletonType()}
        </div>
    )
}

export default Skeleton

import { CircleCheckIcon } from '../Icons/CircleCheckIcon/CircleCheckIcon'

export interface ILiveSign {
    size?: number
    type?: 'default' | 'live-now' | 'live-end' | 'mint-end' | 'upcoming'
}

export const LiveSign = (props: ILiveSign) => {
    const { size = 12, type = 'default' } = props

    return (
        <>
            {type === 'default' && (
                <div
                    className='rounded-full border-[1px] border-colors-foreground-tertiary bg-transparent'
                    style={{
                        width: `${size}px`,
                        height: `${size}px`,
                    }}
                ></div>
            )}

            {type === 'live-now' && (
                <div
                    className='flex items-center justify-center overflow-hidden'
                    style={{
                        width: `${size}px`,
                        height: `${size}px`,
                    }}
                >
                    <div
                        className={`absolute animate-ping rounded-full bg-colors-foreground-brand-primary bg-opacity-35`}
                        style={{
                            width: `${size}px`,
                            height: `${size}px`,
                        }}
                    ></div>
                    <div
                        className={`absolute rounded-full bg-colors-foreground-brand-primary`}
                        style={{
                            width: `${Number(size) / 2}px`,
                            height: `${Number(size) / 2}px`,
                        }}
                    ></div>
                </div>
            )}

            {type === 'live-end' && <CircleCheckIcon color='var(--colors-foreground-tertiary)' size={size} />}

            {type === 'mint-end' && <div className={` rounded-full bg-gray-400`} style={{ height: size, width: size }} />}

            {type === 'upcoming' && <div className={` rounded-full bg-[#F9B806]`} style={{ height: size, width: size }} />}
        </>
    )
}

export default LiveSign

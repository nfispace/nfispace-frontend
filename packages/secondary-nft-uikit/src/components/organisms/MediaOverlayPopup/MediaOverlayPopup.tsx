import ImageCDN from '../../../helpers/imageCDNWithMedia'
import { IMainOverlayPopup, MainOverlayPopup } from '../MainOverlayPopup'

export interface IMediaOverlayPopup extends IMainOverlayPopup {
    src: string
    srcType: 'IMAGE' | 'VIDEO'
    alt: string
}

export const MediaOverlayPopup = (props: IMediaOverlayPopup) => {
    const { visible, src, srcType, alt, onClose } = props

    return (
        <MainOverlayPopup onClose={onClose} visible={visible}>
            <div className='relative mt-20 flex h-full w-full items-center justify-center overflow-hidden px-[15px] py-[10%]'>
                <div className='relative flex h-full w-full items-center justify-center overflow-hidden'>
                    {true && (
                        <>
                            {srcType === 'IMAGE' ? (
                                <ImageCDN alt={alt} className='h-full w-auto object-contain' fill quality={10} src={src} />
                            ) : (
                                <video
                                    autoPlay
                                    className={`h-auto max-h-[100%] w-auto max-w-[100%] object-contain`}
                                    controls
                                    muted
                                    src={src}
                                >
                                    <source src={src} type='video/mp4' />
                                </video>
                            )}
                        </>
                    )}
                </div>
            </div>
        </MainOverlayPopup>
    )
}

export default MediaOverlayPopup

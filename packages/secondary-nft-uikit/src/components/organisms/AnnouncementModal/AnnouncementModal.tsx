import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useState } from 'react'

import { IMainModalProps } from '../../molecules/MainModal/MainModal'

// Dynamically import components
const ImageCDN = dynamic(() => import('../../../helpers/imageCDNWithMedia'))
const Button = dynamic(() => import('../../atoms/Button/Button'))
const Checkbox = dynamic(() => import('../../atoms/Checkbox/Checkbox'))
const MainModal = dynamic(() => import('../../molecules/MainModal/MainModal'))

export interface IAnnouncementModalProps extends IMainModalProps {
    id: string
    name: string
    description: string
    image: string
    link: string
    onCloseAnnouncement: (isChecked: boolean, id: string) => void
    onClickCheckbox?: (e: boolean, modalId: string) => void
    wordings: {
        buttonText: string
        checkBlockText: string
    }
}

export const AnnouncementModal = (props: IAnnouncementModalProps) => {
    const { id, name, description, image, link, onCloseAnnouncement, onClickCheckbox, wordings, ...rest } = props
    const [isChecked, setIsChecked] = useState(false)

    const handleClose = () => {
        onCloseAnnouncement(isChecked, id)
    }
    return (
        <MainModal
            containerClassName='p-spacing-3xl'
            isChildrenOverflow={true}
            isShowBorderTitle
            onClose={handleClose}
            title={rest.title}
            titleCss='typo-h3-semi text-colors-text-primary'
            visible={rest?.visible}
            widthCss='desktop:max-w-[572px] desktop:min-w-[572px] mobile:min-w-full tablet:max-w-[666px]'
            wrapperClassName='mobile:min-w-full p-spacing-2xl tablet:justify-center tablet:flex'
        >
            <div className='no-scrollbar h-full w-full overflow-scroll'>
                <div className='no-scrollbar mb-spacing-3xl mt-spacing-xl flex h-fit w-full flex-col items-center gap-spacing-xl overflow-y-auto mobile:mt-spacing-xl  mobile:max-h-[400px] desktop:max-h-[396px] desktop:gap-spacing-3xl'>
                    <div className='flex w-full flex-col gap-2'>
                        <div className='typo-body2-med text-colors-text-primary'>{name}</div>
                        <div className='no-scrollbar typo-body2-reg text-colors-text-secondary'>{description}</div>
                    </div>
                    {image && (
                        <div className='min-h-auto relative min-h-[292px] w-full overflow-hidden  rounded-md object-cover mobile:min-h-[206px]'>
                            <ImageCDN alt={`announcement-image-${name}`} className='object-cover' fill src={image} />
                        </div>
                    )}
                </div>

                <div className='w-full'>
                    <Link aria-label={`announcement-` + name} href={link} onClick={handleClose}>
                        <Button customWidth={`w-full`} type='primary'>
                            <span className='typo-body2-semi text-colors-text-on-brand'>{wordings?.buttonText}</span>
                        </Button>
                    </Link>
                    <div className='mt-4 flex w-full gap-2'>
                        <Checkbox
                            checked={isChecked}
                            onChange={(e) => {
                                setIsChecked((e) => !e)
                                onClickCheckbox?.(e?.target?.checked, id)
                            }}
                            type={'checkbox'}
                        />
                        <span
                            className='typo-body3-med cursor-pointer text-colors-text-secondary'
                            onClick={() => {
                                setIsChecked((e) => !e)
                                onClickCheckbox?.(!isChecked, id)
                            }}
                        >
                            {wordings?.checkBlockText}
                        </span>
                    </div>
                </div>
            </div>
        </MainModal>
    )
}

export default AnnouncementModal

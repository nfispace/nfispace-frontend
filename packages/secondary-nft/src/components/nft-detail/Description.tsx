import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useRef } from 'react'

const ContainerCollapse = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/molecules/ContainerCollapse/ContainerCollapse')
)

export interface INftDescription {
    title: string
    subtitle?: string
    description: string
}
const Description = (props: INftDescription) => {
    const { description } = props
    const descriptionRef = useRef<HTMLParagraphElement>(null)
    const descriptionMobileRef = useRef<HTMLParagraphElement>(null)
    const { t } = useTranslation()
    const titleDesc = t('secondary:COMMON_DETAILS')

    return (
        <>
            {description && (
                <div className='desktop:block largeDesktop:block hidden'>
                    <div className='typo-body2-semi text-colors-text-primary mb-1 mt-3 w-full truncate'>{titleDesc}</div>

                    <p
                        className={`no-scrollbar text-colors-text-secondary typo-body3-reg relative max-h-[100px] w-full overflow-y-scroll break-words`}
                        ref={descriptionRef}
                    >
                        {description}
                    </p>
                </div>
            )}
            <div className='desktop:hidden largeDesktop:hidden block rounded-[16px] border bg-white p-6'>
                <ContainerCollapse
                    chevronColor='var(--colors-foreground-secondary)'
                    iconTitle={<span className=' typo-body2-semi'>{titleDesc}</span>}
                    isShow={false}
                    wordings={{
                        empty: t('secondary:COMMON_NO_DATA'),
                        title: t('secondary:COMMON_LISTING')
                    }}
                >
                    <>
                        {description && (
                            <>
                                <p
                                    className={`relative max-h-[100px] w-full overflow-y-scroll break-words text-sm text-[#52525B]`}
                                    ref={descriptionMobileRef}
                                >
                                    {description}
                                </p>
                            </>
                        )}
                    </>
                </ContainerCollapse>
            </div>
        </>
    )
}

export default Description

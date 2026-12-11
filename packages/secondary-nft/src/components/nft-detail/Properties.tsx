import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useState } from 'react'

import type { IDetailData } from './Detail'

const ContainerCollapse = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/molecules/ContainerCollapse/ContainerCollapse')
)
const Button = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Button/Button'))

interface IProperties {
    items: IDetailData[]
}

const Properties = (props: IProperties) => {
    const { items } = props
    const [showAllProperties, setShowAllProperties] = useState(false)

    const findRarity = items?.find((i) => i?.name?.toLowerCase() === 'rarity')

    const { t } = useTranslation()

    return (
        <>
            <div className='mobile:p-0 mobile:border-none tablet:p-0 tablet:border-none desktop:block largeDesktop:block mobile:rounded-[16px]  bg-colors-background-primary tablet:rounded-[16px] mobile:border tablet:border border-colors-border-primary'>
                <ContainerCollapse
                    chevronColor='var(--colors-foreground-secondary)'
                    containerClassName={`desktop:rounded-none desktop:p-0`}
                    iconTitle={undefined}
                    isBorder={false}
                    isShow
                    wordings={{
                        title: t('secondary:COMMON_PROPERTIES'),
                        empty: ''
                    }}
                >
                    <>
                        <div className='gap-spacing-md flex flex-col'>
                            {findRarity && (
                                <div className='flex w-full' key={`property-rarity`}>
                                    <div className='typo-body3-reg text-colors-text-secondary w-1/2 text-left'>
                                        {findRarity?.name}
                                    </div>
                                    <div className='typo-body3-reg text-colors-text-primary w-1/2 text-left'>
                                        {findRarity?.value}
                                    </div>
                                </div>
                            )}
                            {items?.map((value, index) => {
                                return (
                                    (index < 5 || showAllProperties) &&
                                    value?.name?.toLowerCase() !== 'rarity' && (
                                        <div className='flex w-full' key={`property-${index}`}>
                                            <div className='typo-body3-reg text-colors-text-secondary w-1/2 truncate text-left'>
                                                {value?.name}
                                            </div>
                                            <div className='typo-body3-reg text-colors-text-primary w-1/2 truncate text-left'>
                                                {value?.value}
                                            </div>
                                        </div>
                                    )
                                )
                            })}
                        </div>
                        <div className='mt-spacing-xl'>
                            {items?.length > 5 && (
                                <Button
                                    customHeight='h-10'
                                    onClick={() => setShowAllProperties(!showAllProperties)}
                                    type='secondary foreground hover'
                                >
                                    <span className='typo-body2-med text-colors-component-buttons-secondary-foreground'>
                                        {showAllProperties
                                            ? t('secondary:COMMON_SHOW_LESS')
                                            : t('secondary:COMMON_SHOW_MORE_AMOUNT', { amount: items?.length - 5 })}
                                    </span>
                                </Button>
                            )}
                        </div>
                    </>
                </ContainerCollapse>
            </div>
        </>
    )
}
export default Properties

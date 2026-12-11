import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import Link from 'next/link'

import { Gift } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/Gift/Gift'
import IconWithLabel from '@marketplace/secondary-nft-uikit/src/components/molecules/IconWithLabel/IconWithLabel'

import DetailName from './DetailName'
import DetailValue from './DetailValue'

const ContainerCollapse = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/molecules/ContainerCollapse/ContainerCollapse')
)
const Button = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Button/Button'))

export interface IDetailData {
    id: number
    name: string
    value: string | number
}

export interface IDetail {
    items: IDetailData[]
    ipfs?: string
    storeContractAddress: string
    privilege?: string
}

const Detail = (props: IDetail) => {
    const { items, ipfs, privilege, storeContractAddress } = props
    const { t } = useTranslation()

    return (
        <>
            <div className=' mobile:p-0 tablet:p-0 mobile:rounded-[16px] tablet:rounded-[16px] bg-colors-background-primary  border-colors-border-primary'>
                <ContainerCollapse
                    chevronColor='var(--colors-foreground-secondary)'
                    containerClassName={`desktop:rounded-none desktop:p-0`}
                    iconTitle={undefined}
                    isBorder={false}
                    isShow
                    wordings={{
                        title: t('secondary:COMMON_DETAILS'),
                        empty: ''
                    }}
                >
                    <>
                        {items?.length > 0 && (
                            <div className='gap-spacing-md flex flex-col'>
                                {items?.map((value, index) => {
                                    return (
                                        index < 5 && (
                                            <div className='flex w-full' key={`property-${index}`}>
                                                <DetailName name={value?.name} />
                                                <DetailValue
                                                    address={storeContractAddress}
                                                    name={value?.name}
                                                    value={value?.value}
                                                />
                                            </div>
                                        )
                                    )
                                })}
                            </div>
                        )}
                        <div className='mt-spacing-xl'>
                            <Link href={ipfs || '#'} target='_blank'>
                                <Button customHeight='h-10' onClick={() => {}} type='secondary foreground hover'>
                                    <span className='typo-body2-med text-colors-component-buttons-secondary-foreground'>
                                        IPFS
                                    </span>
                                </Button>
                            </Link>
                        </div>
                        <div className='mt-spacing-xl'>
                            <Link href={privilege || '#'} target='_blank'>
                                <Button customHeight='h-10' onClick={() => {}} type='secondary foreground hover'>
                                    <IconWithLabel
                                        className='flex w-full items-center justify-start gap-2'
                                        icon={<Gift color='var(--colors-text-primary)' size={16} />}
                                        label={
                                            <p className='typo-body2-med text-colors-component-buttons-secondary-foreground'>
                                                {t('secondary:COMMON_PRIVILEGE')}
                                            </p>
                                        }
                                    />
                                </Button>
                            </Link>
                        </div>
                    </>
                </ContainerCollapse>
            </div>
        </>
    )
}
export default Detail

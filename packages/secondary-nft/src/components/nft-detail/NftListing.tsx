import dayjs from 'dayjs'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useMemo } from 'react'
import { useSelector } from 'react-redux'

import { Avatar } from '@marketplace/secondary-nft-uikit/src/components/atoms/Avatar/Avatar'
import { IHeaders, ITableSort } from '@marketplace/secondary-nft-uikit/src/components/organisms/MainTable/MainTable'

import useEstimateMultiCurrency from '@hooks/useEstimateMultiCurrency'
import { appSelectorNftProfiles } from '@redux/slice/nft-profile/nftProfileSlice'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'
import { hideText } from '@utils/text'
import { ListingApiAPIGetListingResponse, ListingServiceListingResponse } from '@services/secondary/data-contracts'

const Button = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Button/Button'))
const TagIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/TagIcon/TagIcon'))
const ContainerCollapse = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/molecules/ContainerCollapse/ContainerCollapse')
)
const MainTable = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainTable/MainTable'))

interface INftListing {
    nftListingData: ListingApiAPIGetListingResponse
    loading: boolean
    onChangePage: (page: number) => void
    onClickBuy: (item: ListingServiceListingResponse) => void
    onSingleSort?: (sort: ITableSort) => void
    ownerAddress?: string
}

const NftListing = (props: INftListing) => {
    const { nftListingData, loading = true, onChangePage, onSingleSort, onClickBuy, ownerAddress } = props
    const { t } = useTranslation()
    const { profiles } = useSelector(appSelectorNftProfiles)
    const wordings = {
        price: t('secondary:COMMON_PRICE'),
        usd: t('secondary:COMMON_USD'),
        quantity: t('secondary:COMMON_QUANTITY'),
        from: t('secondary:COMMON_FROM'),
        expired: t('secondary:COMMON_EXPIRED'),
        action: ''
    }

    const { convertCurrencyToUSD } = useEstimateMultiCurrency()

    const headers = [
        {
            key: 'price',
            label: wordings.price,
            isSort: true,
            className: 'pr-spacing-xl h-[24px]'
        },
        {
            key: 'usd',
            label: wordings.usd,
            isSort: true,
            className: 'pl-spacing-xl h-[24px]'
        },
        {
            key: 'quantity',
            label: wordings.quantity,
            isSort: true,
            className: 'pl-spacing-xl h-[24px]'
        },
        {
            key: 'from',
            label: wordings.from,
            className: 'pl-spacing-xl h-[24px]'
        },

        {
            key: 'expired',
            label: wordings.expired,
            className: 'pl-spacing-xl h-[24px]'
        },
        {
            key: 'action',
            label: '',
            className: 'pl-spacing-xl h-[24px]',
            isSpecial: true
        }
    ] as IHeaders[]

    const tableRecords = useMemo(() => {
        const records = nftListingData?.lists

        return records?.map((item, index) => {
            const isOwnerFrom = ownerAddress ? ownerAddress?.toLowerCase() === item?.from?.toLowerCase() : false
            const convertedUSD = convertCurrencyToUSD(item?.price, item?.currency)

            return {
                key: `linsting-record-${index}`,
                price: (
                    <div className='typo-body3-reg text-colors-text-primary'>{`${statNumber(item?.price, 2)} ${mappingCurrency(
                        item?.currency
                    )}`}</div>
                ),
                usd: (
                    <div className='typo-body3-reg text-colors-text-primary'>
                        {`${
                            item?.price && item?.currency
                                ? convertedUSD
                                    ? convertedUSD + ` ${mappingCurrency(`usd`)}`
                                    : '-'
                                : '-'
                        }`}
                    </div>
                ),
                quantity: <div className='typo-body3-reg text-colors-text-primary'>{item?.remain}</div>,
                from: (
                    <Link className='flex gap-1' href={'/profile/' + item?.from} target='_blank'>
                        <Avatar
                            circle={true}
                            quality={80}
                            size={24}
                            src={profiles?.[item?.from]?.thumbnail_image ? profiles?.[item?.from]?.thumbnail_image : item?.from}
                            type={profiles?.[item?.from]?.thumbnail_image ? 'IMAGE' : 'IDENTICON'}
                        />
                        <span className='typo-body3-reg text-colors-text-primary'>
                            {isOwnerFrom ? t('secondary:COMMON_YOU') : item?.from ? hideText(item?.from) : '-'}
                        </span>
                    </Link>
                ),
                expired: (
                    <div className='typo-body3-reg text-colors-text-tertiary'>
                        {dayjs(item?.end_time * 1000)?.format('D MMM YYYY hh:mm A')}
                    </div>
                ),
                action: (
                    <Button
                        childrenClassName='typo-body2-semi'
                        customHeight='h-10 max-h-10'
                        customWidth='w-[80px]'
                        disabled={isOwnerFrom}
                        onClick={() => {
                            onClickBuy(item)
                        }}
                        rounded='rounded-radius-4xl'
                        type='secondary foreground hover'
                    >
                        <span className='typo-small-semi'>{t('secondary:COMMON_BUYNOW')}</span>
                    </Button>
                )
            }
        })
    }, [nftListingData?.lists, convertCurrencyToUSD, profiles])

    return (
        <ContainerCollapse
            chevronColor='var(--colors-text-on-brand)'
            chevronSize={16}
            iconTitle={<TagIcon color='var(--colors-text-primary)' size={16} />}
            isShow
            wordings={{
                title: t('secondary:COMMON_LISTING'),
                empty: ''
            }}
        >
            <div className='flex w-full'>
                <div className='no-scrollbar relative w-full'>
                    <MainTable
                        centerPagination
                        data={tableRecords}
                        header={headers}
                        isShowSpecial
                        itemPerPage={5}
                        key='listing-table'
                        loading={loading}
                        numberRow={nftListingData?.lists?.length || 1}
                        onPaginate={onChangePage}
                        onSingleSort={onSingleSort}
                        skeletonRowClassName='h-10'
                        tableClassName='!bg-colors-component-buttons-secondary-foreground-hover'
                        tableName='listing-nft-table'
                        tdClassName='pt-spacing-xl'
                        tdItemClass='h-10 pl-spacing-xl'
                        totalData={nftListingData?.pagination?.total}
                        wordings={{
                            noData: t('secondary:COMMON_NO_LISTING_YET')
                        }}
                    />
                </div>
            </div>
        </ContainerCollapse>
    )
}

export default NftListing

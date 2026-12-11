import dayjs from 'dayjs'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useMemo } from 'react'
import { useSelector } from 'react-redux'

import { Avatar } from '@marketplace/secondary-nft-uikit/src/components/atoms/Avatar/Avatar'
import { ITooltipPosition } from '@marketplace/secondary-nft-uikit/src/components/atoms/Tooltip/Tooltip'
import { IHeaders, ITableSort } from '@marketplace/secondary-nft-uikit/src/components/organisms/MainTable/MainTable'

import useEstimateMultiCurrency from '@hooks/useEstimateMultiCurrency'
import { appSelectorNftProfiles } from '@redux/slice/nft-profile/nftProfileSlice'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'
import { hideText } from '@utils/text'
import { OfferApiAPIGetOfferResponse, OfferServiceOffer } from '@services/secondary/data-contracts'

const Tooltip = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Tooltip/Tooltip'))
const ExclamationIcon = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ExclamationIcon/ExclamationIcon')
)
const Button = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Button/Button'))
const OfferIcon = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/OfferIcon/OfferIcon'))
const ContainerCollapse = dynamic(
    import('@marketplace/secondary-nft-uikit/src/components/molecules/ContainerCollapse/ContainerCollapse')
)
const MainTable = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainTable/MainTable'))

interface INftOffer {
    offerList: OfferApiAPIGetOfferResponse
    walletAddress?: string
    ownerQuantity?: number
    isShowOfferButton: boolean
    loading?: boolean
    onClickAccept: (id: OfferServiceOffer) => void
    onSingleSort: (sort: ITableSort) => void
    onChangePage: (page: number) => void
}
const NftOffer = (props: INftOffer) => {
    const { offerList, walletAddress, isShowOfferButton, ownerQuantity, onClickAccept, onSingleSort, onChangePage, loading } =
        props

    const { t } = useTranslation()
    const { profiles } = useSelector(appSelectorNftProfiles)
    const wordings = {
        price: t('secondary:COMMON_PRICE'),
        usd: t('secondary:COMMON_USD'),
        quantity: t('secondary:COMMON_QUANTITY'),
        from: t('secondary:COMMON_FROM'),
        expired: t('secondary:COMMON_EXPIRED'),
        acceptOffer: t('secondary:COMMON_ACCEPT_OFFER')
    }

    const { convertCurrencyToUSD } = useEstimateMultiCurrency()

    const OfferRowItem = (item: OfferServiceOffer) => {
        const disableAcceptButton =
            !item?.is_enough_balance ||
            item?.from?.toLowerCase() === walletAddress?.toLowerCase() ||
            ownerQuantity < item?.quantity

        const isOwnerFrom = walletAddress ? walletAddress?.toLowerCase() === item?.from?.toLowerCase() : false

        const estPrice = convertCurrencyToUSD(item?.offer_price?.price, item?.offer_price?.symbol)
        return {
            price: (
                <div className='typo-body3-reg text-colors-text-primary flex items-center gap-1'>
                    {!item?.is_enough_balance && (
                        <div className='z-20 cursor-pointer'>
                            <Tooltip
                                containerClassName='-bottom-[12px]'
                                content={
                                    <div className='typo-body3-med text-colors-text-primary text-center'>
                                        {t('secondary:ERROR_BALANCE_INSUFFICIENT')}
                                    </div>
                                }
                                pointerClassName='bottom-[12px]'
                                position={'RIGHT' as ITooltipPosition}
                                width='w-[229px]'
                            >
                                <ExclamationIcon color='var(--colors-foreground-error-secondary)' size={16} />
                            </Tooltip>
                        </div>
                    )}
                    <div className='z-10'>
                        <p>{`${statNumber(item?.offer_price?.price)} ${mappingCurrency(item?.offer_price?.symbol)}`}</p>
                    </div>
                </div>
            ),
            usd: (
                <div className='typo-body3-reg text-colors-text-primary'>
                    {item?.offer_price?.price && item?.offer_price?.symbol && estPrice
                        ? `${estPrice} ${mappingCurrency(`usd`)}`
                        : '-'}
                </div>
            ),
            quantity: (
                <>
                    <div className='typo-body3-reg text-colors-text-brand'>{item?.quantity || '-'}</div>
                    {item?.quantity > ownerQuantity ? (
                        <div className='z-20 ml-1 cursor-pointer'>
                            <Tooltip
                                containerClassName='-bottom-[12px]'
                                content={
                                    <div className='typo-body3-med text-colors-text-primary text-center'>
                                        {t('secondary:WARNING_ACCEPT_OFFER_SUPPLY')}
                                    </div>
                                }
                                pointerClassName='bottom-[12px]'
                                position={'RIGHT' as ITooltipPosition}
                                width='w-[229px]'
                            >
                                <ExclamationIcon color='var(--colors-foreground-error-secondary)' size={16} />
                            </Tooltip>
                        </div>
                    ) : null}
                </>
            ),
            from: (
                <Link className='flex items-center gap-1' href={`/profile/${item?.from}`} target='_blank'>
                    <div className='flex gap-2'>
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
                    </div>
                </Link>
            ),
            expired: (
                <div className='typo-body3-reg text-colors-text-tertiary'>
                    {dayjs(item?.end_date * 1000).format('DD MMM YYYY HH:mm')}
                </div>
            ),
            action: (
                <>
                    {isShowOfferButton && (
                        <>
                            <Button
                                childrenClassName='typo-body2-semi'
                                customHeight='h-10 max-h-10'
                                customWidth='w-[80px]'
                                disabled={disableAcceptButton}
                                onClick={() => {
                                    onClickAccept(item)
                                }}
                                type='secondary foreground hover'
                            >
                                <span className='typo-small-semi'>{t('secondary:COMMON_ACCEPT')}</span>
                            </Button>
                        </>
                    )}
                </>
            )
        }
    }

    const records = useMemo(() => {
        return offerList?.offers?.map((i) => OfferRowItem(i))
    }, [offerList, ownerQuantity, walletAddress, convertCurrencyToUSD])

    const headers = [
        {
            key: 'price',
            label: wordings.price,
            className: 'h-[24px]',
            isSort: true
        },
        {
            key: 'usd',
            label: wordings.usd,
            className: 'h-[24px] pl-spacing-xl',
            isSort: true
        },
        {
            key: 'quantity',
            label: wordings.quantity,
            className: 'h-[24px] pl-spacing-xl',
            isSort: true
        },
        {
            key: 'from',
            label: wordings.from,
            className: 'h-[24px] pl-spacing-xl'
        },

        {
            key: 'expired',
            label: wordings.expired,
            className: 'h-[24px] pl-spacing-xl'
        },
        {
            key: 'action',
            label: '',
            className: 'h-[24px] pl-spacing-xl',
            isSpecial: true
        }
    ] as IHeaders[]

    return (
        <ContainerCollapse
            chevronColor='var(--colors-text-on-brand)'
            chevronSize={16}
            iconTitle={<OfferIcon color='var(--colors-text-primary)' size={16} />}
            isShow
            wordings={{
                title: t('secondary:COMMON_OFFER'),
                empty: ''
            }}
        >
            <div className='flex w-full'>
                <div className='no-scrollbar relative w-full'>
                    <MainTable
                        centerPagination
                        data={records}
                        header={headers}
                        isShowSpecial
                        itemPerPage={5}
                        loading={loading}
                        numberRow={offerList?.offers?.length || 1}
                        onPaginate={onChangePage}
                        onSingleSort={onSingleSort}
                        skeletonRowClassName='h-10'
                        tableClassName='!bg-colors-component-buttons-secondary-foreground-hover'
                        tableName='offer-nft-table'
                        tdClassName='pt-spacing-xl'
                        tdItemClass='h-10  pl-spacing-xl'
                        totalData={offerList?.pagination?.total}
                    />
                </div>
            </div>
        </ContainerCollapse>
    )
}

export default NftOffer

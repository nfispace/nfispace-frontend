import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import { IHeaders } from '@marketplace/secondary-nft-uikit/src/components/organisms/MainTable/MainTable'

import { OfferServiceOffer, OfferServiceReceiveOffer } from '@services/secondary/data-contracts'
import { PROFILE_OFFER_PAGE_SIZE } from '@hooks/profile/useProfileOffers'
import { formatDate } from '@utils/formatDate'
import { mappingCurrency } from '@utils/mappingCurrency'
import statNumber from '@utils/statNumber'

import { FloorPriceCell, OfferItemCell, OfferPriceCell, WarningTooltip } from './OfferTableCells'

const MainTable = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/MainTable/MainTable'))
const Button = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Button/Button'))

const SKELETON_ROW = 10
const DATE_FORMAT = 'DD MMM YYYY HH:mm A'
const HEADER_CLASS = 'pb-4 border-b border-b-colors-border-primary'

interface IOfferTableProps {
    /** true for offers the user made, false for offers the user received */
    isMyOffers: boolean
    myOffers: OfferServiceOffer[]
    receivedOffers: OfferServiceReceiveOffer[]
    loading: boolean
    totalData: number
    currentPage: number
    onPaginate: (page: number) => void
    onCancel: (item: OfferServiceOffer) => void
    onAccept: (item: OfferServiceReceiveOffer) => void
}

const OfferTable = (props: IOfferTableProps) => {
    const { isMyOffers, myOffers, receivedOffers, loading, totalData, currentPage, onPaginate, onCancel, onAccept } = props
    const { t } = useTranslation()

    const column = (key: string, label: string): IHeaders => ({
        key,
        label,
        columnClassName: 'h-[56px]',
        className: HEADER_CLASS
    })
    const headers: IHeaders[] = [
        column('item', t('secondary:COMMON_ITEM')),
        column('price', t('secondary:COMMON_PRICE')),
        column('floorPrice', t('secondary:COMMON_FLOOR_PRICE')),
        column('quantity', t('secondary:COMMON_QUANTITY')),
        column('expired', t('secondary:COMMON_EXPIRED')),
        {
            key: 'action',
            label: '',
            columnClassName: 'h-[64px]',
            className: `h-[37.5px] mobile:min-w-[87px] tablet:min-w-[234px] desktop:min-w-[256px] ${HEADER_CLASS}`,
            isSpecial: true
        }
    ]

    const sharedCells = (item: OfferServiceOffer | OfferServiceReceiveOffer) => ({
        item: (
            <OfferItemCell
                isEnoughBalance={item?.is_enough_balance}
                nftId={item?.nft_id}
                nftImage={item?.nft_image}
                nftName={item?.nft_name}
            />
        ),
        floorPrice: <FloorPriceCell floorPrice={item?.floor_price} />,
        expired: <div className='typo-body3-med text-colors-text-tertiary'>{formatDate(item?.end_date, DATE_FORMAT)}</div>
    })

    const myOfferRow = (item: OfferServiceOffer) => ({
        ...sharedCells(item),
        price: (
            <OfferPriceCell
                label={
                    <>
                        {item?.offer_price?.price} {item?.offer_price?.symbol}
                    </>
                }
                offerPrice={item?.offer_price}
            />
        ),
        quantity: <div className='typo-body3-semi text-colors-text-primary'>{item?.quantity}</div>,
        action: (
            <Button
                customHeight='h-10'
                customWidth='max-w-[256px] w-full'
                onClick={() => onCancel(item)}
                rounded='rounded-radius-4xl'
                type='secondary destructive'
            >
                {t('secondary:COMMON_CANCEL')}
            </Button>
        )
    })

    const receivedOfferRow = (item: OfferServiceReceiveOffer) => {
        const ownsEnough = item?.owner_nft_quantity >= item?.quantity
        return {
            ...sharedCells(item),
            price: (
                <OfferPriceCell
                    label={
                        <>
                            {statNumber(item?.offer_price?.price)} {mappingCurrency(item?.offer_price?.symbol)}
                        </>
                    }
                    offerPrice={item?.offer_price}
                />
            ),
            quantity: (
                <div className='desktop:gap-[13px] flex items-center gap-2'>
                    <div className='typo-body3-semi text-colors-text-primary'>{item?.quantity}</div>
                    {ownsEnough ? null : <WarningTooltip>{t('secondary:WARNING_ACCEPT_OFFER_SUPPLY')}</WarningTooltip>}
                </div>
            ),
            action: (
                <Button
                    customHeight='h-10'
                    customWidth='max-w-[256px] w-full'
                    disabled={!item?.is_enough_balance || item?.owner_nft_quantity < item?.quantity}
                    onClick={() => onAccept(item)}
                    rounded='rounded-radius-4xl'
                    type='secondary'
                >
                    {t('secondary:COMMON_ACCEPT')}
                </Button>
            )
        }
    }

    return (
        <MainTable
            borderHeaders={false}
            centerPagination
            currentPage={currentPage}
            data={isMyOffers ? myOffers?.map(myOfferRow) : receivedOffers?.map(receivedOfferRow)}
            header={headers}
            headerClassName='pr-spacing-5xl'
            isShowSpecial
            itemPerPage={PROFILE_OFFER_PAGE_SIZE}
            loading={loading}
            numberRow={SKELETON_ROW}
            onPaginate={onPaginate}
            skeletonClassName={'flex flex-row gap-6 p-4 h-12'}
            skeletonRowClassName={'flex gap-spacing-3xl pt-spacing-4xl'}
            specialTdClassName='pl-spacing-5xl'
            tableName='profile-offer-table'
            tbodyClassName='before:content-[` `] before:min-h-[16px] before:block'
            tdClassName='pb-spacing-xl pr-spacing-5xl'
            tdItemClass='h-16'
            totalData={totalData}
            wordings={{ noData: t('secondary:COMMON_NO_OFFER_YET') }}
        />
    )
}

export default OfferTable

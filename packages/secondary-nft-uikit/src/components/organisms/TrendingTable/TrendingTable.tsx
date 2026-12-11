import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import kebabCase from 'lodash/kebabCase'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useEffect, useState } from 'react'

import { CollectionServiceCollection } from '@marketplace/secondary-nft/src/services/secondary/data-contracts'
import { mappingCurrency } from '@marketplace/secondary-nft/src/utils/mappingCurrency'

import styles from '../../../assets/maintable.module.css'
import { IHeaders } from '../MainTable/MainTable'

const Button = dynamic(() => import('../../atoms/Button/Button'))
const ButtonGroup = dynamic(() => import('../../molecules/ButtonGroup/ButtonGroup'))
const Dropdown = dynamic(() => import('../../molecules/Dropdown/Dropdown'))
const MainTable = dynamic(() => import('../MainTable/MainTable'))
const ImageTransform = dynamic(() => import('../../../helpers/imageTransformation'))

export interface ITrendingTableProps {
    wordings: {
        title: string
        buttonLabel: string
        noData: string
    }
    loading: boolean
    data: CollectionServiceCollection[]
    /** One entry per column, in display order: rank, collection, floor price, volume, change. */
    header: [IHeaders, IHeaders, IHeaders, IHeaders, IHeaders]
    filter: {
        name: string
        key: string
    }[]
    onChangeFilter: (e: string) => void
}

const IMAGE_QUALITY = 70

export const TrendingTable = (props: ITrendingTableProps) => {
    const { wordings, loading, filter, data, header, onChangeFilter } = props
    const [currentButtonGroup, setCurrentButtonGroup] = useState<{ key: string; name: string }>({ key: '1', name: '1 Day' })
    const [delayedLoading, setDelayedLoading] = useState(false)

    useEffect(() => {
        let timeoutId: NodeJS.Timeout

        if (delayedLoading) {
            timeoutId = setTimeout(() => {
                setDelayedLoading(false)
            }, 400)
        } else {
            setDelayedLoading(false)
        }

        return () => {
            if (timeoutId) {
                clearTimeout(timeoutId)
            }
        }
    }, [delayedLoading])

    const handleOnChangeDay = (e: { key: string; name: string }) => {
        setCurrentButtonGroup({ ...currentButtonGroup, key: e?.key })
        onChangeFilter(e?.key)
        setDelayedLoading(true)
    }

    const TrendingCover = ({ item }: { item: CollectionServiceCollection }) => {
        return (
            <div className='relative aspect-square max-h-10 min-h-10 min-w-10 max-w-10 overflow-hidden rounded-radius-md border border-[#00000014] desktop:max-h-[78px] desktop:min-h-[78px] desktop:min-w-[78px] desktop:max-w-[78px]'>
                <ImageTransform
                    alt={`trending-table-avatar-${kebabCase(item?.name || '')}`}
                    className='object-cover'
                    fill
                    quality={IMAGE_QUALITY}
                    sizes='65px'
                    sources={[
                        {
                            media: '(max-width: 1023px)',
                            width: 65,
                            height: 65,
                            cloudFlareHeight: 65,
                            cloudFlareWidth: 65,
                            src: item?.image as string,
                        },
                        {
                            media: '(min-width: 1024px)',
                            width: 120,
                            height: 120,
                            cloudFlareHeight: 120,
                            cloudFlareWidth: 120,
                            src: item?.image as string,
                        },
                    ]}
                    src={item?.image as string}
                    unoptimized={true}
                />
            </div>
        )
    }

    return (
        <div className='relative flex h-full w-full flex-col bg-colors-background-primary px-2 mobile:gap-spacing-3xl tablet:gap-spacing-4xl desktop:gap-spacing-xl'>
            <div className='no-scrollbar mobile:overflow-x-auto tablet:overflow-x-auto'>
                <div className='flex h-full w-full flex-row justify-between gap-8 mobile:min-w-[360px] mobile:flex-nowrap tablet:flex-nowrap'>
                    <p className='typo-h3-semi text-colors-text-primary mobile:typo-body2-semi'>{wordings.title}</p>
                    <div className='flex h-max w-max max-w-full mobile:justify-between mobile:gap-spacing-md tablet:gap-spacing-3xl desktop:gap-spacing-3xl'>
                        <div className='mobile:hidden'>
                            <ButtonGroup activeTab={currentButtonGroup?.key} onChange={handleOnChangeDay} tabs={filter} />
                        </div>
                        <div className='hidden w-full justify-end mobile:flex'>
                            <Dropdown
                                arrowSize={13}
                                arrowType='chevron'
                                defaultValue={currentButtonGroup?.name}
                                heightClass='mobile:h-[32px]'
                                iconColor={'var(--colors-foreground-tertiary)'}
                                onChange={(option) => {
                                    option &&
                                        handleOnChangeDay({
                                            key: option.key,
                                            name: option.name,
                                        })
                                }}
                                optionTextClassName='typo-body3-reg'
                                options={filter}
                                valueTextClassName='typo-body3-reg'
                                widthClass='min-w-[120px] max-w-[164px] w-full !static'
                            />
                        </div>
                        <Link
                            aria-label='view all collections by volume'
                            href={{ pathname: '/explore', query: { sort: 'desc', order_by: 'volume', page: 1, limit: 16 } }}
                        >
                            <Button
                                ariaLabel='view all collections by volume'
                                customHeight='h-11 mobile:h-[32px]'
                                customWidth='w-max mobile:w-[104px]'
                                rounded='rounded-radius-lg mobile:rounded-full'
                                type='secondary'
                            >
                                <div className='flex flex-row items-center justify-center gap-2'>
                                    <p className='typo-body2-semi text-colors-component-buttons-secondary-foreground mobile:typo-body3-semi'>
                                        {wordings.buttonLabel}
                                    </p>
                                    <FontAwesomeIcon
                                        className='colors-component-buttons-secondary-foreground w-[11px] font-[900]'
                                        icon={faArrowRight}
                                        width={12}
                                    />
                                </div>
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
            <div className='relative w-full mobile:h-[349px] tablet:h-[425px] desktop:h-[741px]'>
                <div className='flex h-[calc(100%+8px)] w-full flex-row gap-spacing-xl overflow-x-auto overflow-y-hidden mobile:h-[calc(100%+16px)]'>
                    <MainTable
                        borderHeaders={false}
                        containerClassName='w-1/2 mobile:min-w-[343px] tablet:min-w-[410px]'
                        data={data
                            ?.filter((_value, i) => i < 5)
                            ?.map((item: CollectionServiceCollection, index: number) => {
                                return {
                                    [header[0].key]: (
                                        <p className='typo-body2-semi hidden text-colors-text-primary desktop:block'>
                                            {index + 1}
                                        </p>
                                    ),
                                    [header[1].key]: (
                                        <p className='typo-body3-med block text-colors-text-primary tablet:typo-small-semi desktop:hidden'>
                                            {index + 1}
                                        </p>
                                    ),
                                    [header[2].key]: (
                                        <>
                                            <div className='flex min-w-[200px] max-w-[200px] flex-row items-center gap-spacing-md mobile:h-[40px] mobile:min-w-[125px] mobile:max-w-[125px] tablet:h-[40px] desktop:h-[80px]'>
                                                <TrendingCover item={item} />
                                                <p className='typo-body3-semi truncate text-colors-text-primary mobile:typo-small-med tablet:typo-small-semi'>
                                                    {item?.name || '-'}
                                                </p>
                                            </div>
                                        </>
                                    ),
                                    [header[3].key]: (
                                        <p className='typo-small-med inline max-w-[90px] text-colors-text-primary desktop:typo-body3-semi'>
                                            <span className='w-full truncate'>
                                                {item?.floor_price?.price?.toString() !== '0'
                                                    ? ` ${item?.floor_price?.price} `
                                                    : `- `}
                                            </span>
                                            {item?.floor_price?.price?.toString() !== '0' && (
                                                <span className='w-max'>{item?.floor_price?.currency || ''}</span>
                                            )}
                                        </p>
                                    ),
                                    [header[4].key]: (
                                        <p className='typo-small-med inline max-w-[52px] text-colors-text-primary desktop:typo-body3-semi'>
                                            <span className='w-full truncate'>
                                                {item?.volume?.price?.toString() !== '0' ? `${item?.volume?.price} ` : `- `}
                                            </span>
                                            {item?.volume?.price?.toString() !== '0' && (
                                                <span className='w-max'>{mappingCurrency(item?.volume?.currency || '')}</span>
                                            )}
                                        </p>
                                    ),
                                }
                            })}
                        disableTableScrollbar={true}
                        header={header}
                        headerClassName='px-spacing-md py-spacing-xl'
                        hidePagination={true}
                        itemPerPage={5}
                        linksHref={data
                            ?.filter((_value, i) => i < 5)
                            ?.map((item) => {
                                return `collection/` + item?.address || ''
                            })}
                        loading={loading || delayedLoading}
                        numberRow={5}
                        rowHeaderClassName='border-b border-colors-foreground-white'
                        skeletonRowClassName='h-[112px] tablet:h-[72px] mobile:h-[56px]'
                        tableClassName={styles.maintable}
                        tableName='trending-left'
                        tdClassName=''
                        tdFirstItemClass='px-spacing-md'
                        tdItemClass='py-spacing-xl px-spacing-md mobile:py-spacing-md mobile:px-spacing-lg'
                        totalData={5}
                        wordings={{ noData: wordings?.noData || 'No collection yet' }}
                    />

                    <MainTable
                        borderHeaders={false}
                        containerClassName='w-1/2 mobile:min-w-[343px] tablet:min-w-[410px]'
                        data={data
                            ?.filter((_value, i) => i >= 5 && i < 10)
                            ?.map((item, index: number) => {
                                return {
                                    [header[0].key]: (
                                        <p className='typo-body2-semi hidden text-colors-text-primary desktop:block'>
                                            {index + 6}
                                        </p>
                                    ),
                                    [header[1].key]: (
                                        <p className='typo-body3-med block text-colors-text-primary tablet:typo-small-semi desktop:hidden'>
                                            {index + 6}
                                        </p>
                                    ),
                                    [header[2].key]: (
                                        <div className='flex min-w-[200px] max-w-[200px] flex-row items-center gap-spacing-md mobile:h-[40px] mobile:min-w-[125px] mobile:max-w-[125px] tablet:h-[40px] desktop:h-[80px]'>
                                            <TrendingCover item={item} />
                                            <p className='typo-body3-semi truncate text-colors-text-primary mobile:typo-small-med tablet:typo-small-semi'>
                                                {item?.name || '-'}
                                            </p>
                                        </div>
                                    ),
                                    [header[3].key]: (
                                        <p className='typo-small-med inline max-w-[73px] text-colors-text-primary desktop:typo-body3-semi'>
                                            <span className='w-full truncate'>
                                                {item?.floor_price?.price?.toString() !== '0'
                                                    ? `${item?.floor_price?.price} `
                                                    : `- `}
                                            </span>
                                            {item?.floor_price?.price?.toString() !== '0' && (
                                                <span className='w-max'>
                                                    {mappingCurrency(item?.floor_price?.currency || '')}
                                                </span>
                                            )}
                                        </p>
                                    ),
                                    [header[4].key]: (
                                        <p className='typo-small-med inline max-w-[52px] text-colors-text-primary desktop:typo-body3-semi'>
                                            <span className='w-full truncate'>
                                                {item?.volume?.price?.toString() !== '0' ? `${item?.volume?.price} ` : `- `}
                                            </span>
                                            {item?.volume?.price?.toString() !== '0' && (
                                                <span className='w-max'>{mappingCurrency(item?.volume?.currency || '')}</span>
                                            )}
                                        </p>
                                    ),
                                }
                            })}
                        disableTableScrollbar={true}
                        header={header}
                        headerClassName='px-spacing-md py-spacing-xl'
                        hidePagination={true}
                        itemPerPage={5}
                        linksHref={data
                            ?.filter((_value, i) => i >= 5 && i < 10)
                            ?.map((item) => {
                                return `collection/` + item?.address || ''
                            })}
                        loading={loading || delayedLoading}
                        numberRow={5}
                        rowHeaderClassName='border-b border-colors-foreground-white'
                        skeletonRowClassName='h-[112px] tablet:h-[72px] mobile:h-[56px]'
                        tableClassName={styles.maintable}
                        tableName='trending-right'
                        tdClassName=''
                        tdFirstItemClass='px-spacing-md'
                        tdItemClass='py-spacing-xl px-spacing-md mobile:py-spacing-md mobile:px-spacing-lg'
                        totalData={5}
                        wordings={{ noData: wordings?.noData || 'No collection yet' }}
                    />
                </div>
            </div>
        </div>
    )
}

export default TrendingTable

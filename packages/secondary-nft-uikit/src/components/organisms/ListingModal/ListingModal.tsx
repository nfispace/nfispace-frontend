import dayjs from 'dayjs'
import Trans from 'next-translate/Trans'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'

import { minusFloat, multiplyFloat } from '@marketplace/secondary-nft/src/helpers/calculate-float-helper'
import { IMultiCurrencyEstimatePriceResDto } from '@marketplace/secondary-nft/src/hooks/swr-api/multiCurrencyEstimatePriceApi'
import { CurrencyApiResponseCurrency } from '@marketplace/secondary-nft/src/services/secondary/data-contracts'
import inputPattern from '@marketplace/secondary-nft/src/utils/inputPattern'
import { mappingCurrency } from '@marketplace/secondary-nft/src/utils/mappingCurrency'
import statNumber from '@marketplace/secondary-nft/src/utils/statNumber'

import { type IDropdownItem } from '../../molecules/Dropdown/Dropdown'

const Avatar = dynamic(() => import('../../atoms/Avatar/Avatar'))
const Button = dynamic(() => import('../../atoms/Button/Button'))
const TooltipIcon = dynamic(() => import('../../atoms/Icons/TooltipIcon/TooltipIcon'))
const VerifyIcon = dynamic(() => import('../../atoms/Icons/VerifyIcon/VerifyIcon'))
const Checkbox = dynamic(() => import('../../atoms/Checkbox/Checkbox'))
const InputNumber = dynamic(() => import('../../molecules/InputNumber/InputNumber'))
const MainModal = dynamic(() => import('../../molecules/MainModal/MainModal'))
const Dropdown = dynamic(() => import('../../molecules/Dropdown/Dropdown'))
const InputWithDropDown = dynamic(() => import('../../molecules/InputWithDropDown/InputWithDropDown'))

export interface IListingModalProps {
    visible: boolean
    onClose: () => void
    nftDetail: {
        name: string
        collectionName?: string
        src: string
        srcType: 'IMAGE' | 'VIDEO' | 'IDENTICON'
        isVerify?: boolean
        ownedTotal: number
        royaltyFee: number
        platformFee: number
        nftType?: string // kap1155 , kap721
    }
    timeObjCalculate?: {
        [field: string]: {
            value: number
            type: 'day' | 'week' | 'month' | 'year' | 'minute' | 'hour'
        }
    }
    wordings: {
        title: string
        available?: string
        setPrice?: string
        quantity?: string
        duration?: string
        expireDate?: string
        summary: string
        listingPrice?: string
        platformFee?: string
        royaltyFee?: string
        totalEarning?: string
        /** Trans tag prop namespace:key */
        agree?: string
        cancelButton?: string
        submitButton: string
        alertValidPrice?: string
    }
    currencyList: CurrencyApiResponseCurrency[]
    multiEstimatePrice?: Record<string, IMultiCurrencyEstimatePriceResDto>
    platformFeeCurrency?: string
    royaltyFeeCurrency?: string
    timeList?: IDropdownItem[]
    termAndConditionLink: string
    onSubmit: (
        price: number,
        currency: { address: string; id: string },
        quantity: number,
        date: { dateStr: string; unix: string; type?: string; value?: number },
    ) => void
    onChangeAgreement?: (checked: boolean) => void
    haveQuantity?: boolean
    defaultDuration?: {
        key: string
        name: string
    }
    dataTestID?: {
        closeButton: string
        inputPrice: string
        optionCurrency: string
        dropdownItemCurrency: string
        increaseQuantity: string
        decreaseQuantity: string
        inputQuantity: string
        optionDuration: string
        itemDropdownDuration: string
        arrowOptionDuration: string
        checkBoxTerm: string
        cancalButton: string
        submitButton: string
    }
}

const defaultDataTestID = 'listing-modal-default'

export const ListingModal = (props: IListingModalProps) => {
    const { pricePattern } = inputPattern()
    const {
        visible,
        onClose,
        nftDetail,
        currencyList,
        timeList,
        timeObjCalculate,
        termAndConditionLink,
        onSubmit,
        onChangeAgreement,
        wordings,
        haveQuantity = false,
        defaultDuration = {
            key: '3D',
            name: '3 Day',
        },
        dataTestID,
        multiEstimatePrice,
    } = props

    const [currencyListState, setCurrencyListState] = useState<CurrencyApiResponseCurrency[]>([])
    // input state
    const [priceListing, setPriceListing] = useState<string>('')
    const [currencyListing, setCurrencyListing] = useState<CurrencyApiResponseCurrency>()
    const [quantityListing, setQuantityListing] = useState(1)
    const [dateListing, setDateListing] = useState({
        dateStr: '',
        unix: '',
        type: '',
        value: 0,
    })
    const [isAgreement, setAgreement] = useState<boolean>(false)

    // estimate time calculate base on duration
    const [estimateTime, setEstimateTime] = useState('')
    const [durationName, setDurationName] = useState('3 Day')

    // royalty fee, platform fee, total earning calculate base on price listing
    const [totalRoyaltyFee, setTotalRoyaltyFee] = useState(0)
    const [totalPlatformFee, setTotalPlatformFee] = useState(0)
    const [totalEarning, setTotalEarning] = useState(0)

    // validate price and handle error
    const [isValidateInput, setIsValidateInput] = useState<boolean>()

    const clearAllState = () => {
        setPriceListing('')
        setCurrencyListing(undefined)
        setCurrencyListState([])
        setQuantityListing(1)
        setDateListing({ dateStr: '', unix: '', type: '', value: 0 })
        setAgreement(false)
        setIsValidateInput(false)
        setTotalEarning(0)
        setTotalRoyaltyFee(0)
        setTotalPlatformFee(0)
    }

    const initialState = () => {
        // set new estimate time, default duration, start date, end date
        if (defaultDuration && timeObjCalculate) {
            const { result, unix } = calculateEstimateTime(defaultDuration.key)
            setEstimateTime(result)
            setDurationName(defaultDuration.name)
            setDateListing({
                dateStr: result,
                unix: unix.toString(),
                type: timeObjCalculate && defaultDuration.key ? timeObjCalculate[defaultDuration.key]?.type : 'day',
                value: timeObjCalculate && defaultDuration.key ? timeObjCalculate[defaultDuration.key]?.value : 3,
            })
        }
        // set default currency (dropdown)
        setCurrencyListing(currencyList?.[0])
        setCurrencyListState(currencyList)
    }

    const handleCloseModal = () => {
        onClose && onClose()
    }

    const calculateEstimateTime = (duration: string) => {
        const result =
            timeObjCalculate && duration
                ? dayjs()
                      ?.add(timeObjCalculate[duration]?.value, timeObjCalculate[duration]?.type)
                      ?.format('DD MMM YYYY, HH:mm A')
                : ''
        const unix =
            timeObjCalculate && duration
                ? dayjs()?.add(timeObjCalculate[duration]?.value, timeObjCalculate[duration]?.type).unix()
                : ''

        return {
            result,
            unix,
        }
    }

    // Note : initial estimate time by default value (defaultDuration)
    useEffect(() => {
        if (defaultDuration && timeObjCalculate && visible) {
            const { result, unix } = calculateEstimateTime(defaultDuration.key)
            setEstimateTime(result)
            setDurationName(defaultDuration.name)
            setDateListing({
                dateStr: result,
                unix: unix.toString(),
                type: timeObjCalculate && defaultDuration.key ? timeObjCalculate[defaultDuration.key]?.type : 'day',
                value: timeObjCalculate && defaultDuration.key ? timeObjCalculate[defaultDuration.key]?.value : 3,
            })
        }
    }, [defaultDuration, timeObjCalculate])

    useEffect(() => {
        const priceTotal = multiplyFloat([parseFloat(priceListing ? priceListing : `0`), quantityListing])
        const calculateRoyaltyFee = multiplyFloat([priceTotal, nftDetail?.royaltyFee / 100])
        const calculatePlatformFee = multiplyFloat([priceTotal, nftDetail?.platformFee / 100])
        const calculateEarningFee = minusFloat([priceTotal, calculateRoyaltyFee, calculatePlatformFee])
        setTotalRoyaltyFee(calculateRoyaltyFee)
        setTotalPlatformFee(calculatePlatformFee)
        setTotalEarning(calculateEarningFee)
    }, [priceListing, nftDetail, quantityListing])

    useEffect(() => {
        // set initial values to state
        if (visible) {
            initialState()
        } else {
            // clear all value on state
            clearAllState()
        }
    }, [visible])

    // calculate estimate price
    const selectEstimatePrice = useMemo(() => {
        let result = 0

        const currencyUpper = currencyListing?.symbol?.toUpperCase()
        if (currencyUpper) {
            const chooseEstimatePrice = multiEstimatePrice?.[currencyUpper]?.usd_value || undefined
            if (chooseEstimatePrice && priceListing) {
                result = multiplyFloat([chooseEstimatePrice || 0, Number(priceListing ? priceListing : `0`)])
            }
        }

        return result
    }, [priceListing, currencyListing, multiEstimatePrice])

    return (
        <MainModal
            containerClassName={'px-spacing-4xl py-spacing-3xl mobile:px-spacing-xl mobile:rounded-b-none tablet:rounded-b-none'}
            isChildrenOverflow={true}
            isTransform={true}
            onClose={handleCloseModal}
            outerClass='mobile:items-end mobile:justify-center tablet:items-end tablet:justify-center'
            title={wordings?.title}
            titleCss='typo-h3-semi text-colors-text-primary'
            visible={visible}
            widthCss={'desktop:w-[660px] w-full'}
            wrapperClassName='mobile:w-full tablet:w-full mobile:!max-h-[100dvh] tablet:!max-h-[100dvh]'
        >
            <div className='no-scrollbar flex h-full w-full flex-col items-start justify-between overflow-scroll mobile:pb-[160px]'>
                <div className='flex w-full flex-col items-start justify-start gap-spacing-3xl px-0 pt-6'>
                    <div className='flex max-w-full items-center justify-start gap-spacing-3xl'>
                        <Avatar circle={false} radius='rounded-md' size={100} src={nftDetail?.src} type={nftDetail?.srcType} />
                        <div className='inline-block min-w-0 max-w-full gap-spacing-xs text-left'>
                            <p className='typo-h4-semi max-w-full truncate text-colors-text-primary'>{nftDetail?.name}</p>
                            <p className='typo-body2-reg inline-flex items-center justify-center gap-1 align-middle text-colors-text-secondary'>
                                {nftDetail?.collectionName}
                                {nftDetail?.isVerify && (
                                    <span>
                                        <VerifyIcon size={16} />
                                    </span>
                                )}
                            </p>
                            {haveQuantity && (
                                <p className='typo-body2-reg text-colors-text-secondary'>
                                    {wordings?.available} {nftDetail?.ownedTotal}
                                </p>
                            )}
                        </div>
                    </div>
                    <div className='flex w-full flex-col items-start justify-start gap-spacing-xl rounded-md border border-colors-border-tertiary p-spacing-xl'>
                        <div className='flex w-full flex-col items-start justify-start gap-spacing-xl'>
                            <p className='typo-body2-semi text-colors-text-primary'>{wordings?.setPrice}</p>
                            {/* Note : Render input with currency list while currency list data is available */}
                            {currencyListState && currencyListState?.length > 0 && (
                                <div className='w-full'>
                                    <InputWithDropDown
                                        className='typo-body3-reg h-12 w-full rounded-l-full border-b border-l border-t border-colors-border-tertiary bg-colors-background-tertiary px-spacing-xl py-spacing-md text-colors-text-primary outline-none placeholder:text-colors-text-secondary disabled:border-colors-border-disable disabled:bg-colors-background-disable disabled:text-colors-text-disable'
                                        dataTestID={{
                                            input: dataTestID?.inputPrice,
                                            optionDropDown: dataTestID?.optionCurrency,
                                            dropdownItem: dataTestID?.dropdownItemCurrency,
                                        }}
                                        defaultDropdownValue={currencyListState?.[0]} // default currency sort by server
                                        defaultValue={priceListing}
                                        dropDownlist={currencyListState}
                                        estimatePrice={
                                            selectEstimatePrice
                                                ? {
                                                      price: statNumber(selectEstimatePrice, 4),
                                                      currency: mappingCurrency('usd'),
                                                  }
                                                : {
                                                      price: '0',
                                                      currency: mappingCurrency('usd'),
                                                  }
                                        }
                                        onChange={(e) => {
                                            setIsValidateInput(true)
                                            setPriceListing(e?.target?.value)
                                        }}
                                        onChangeDropdown={(e) => {
                                            setCurrencyListing(e)
                                        }}
                                        optionTextClassName='typo-body3-med'
                                        placeholder={'0'}
                                        regExp={pricePattern}
                                        visible={visible}
                                        withDropdown={currencyListState ? true : false}
                                        withEstimatePrice={selectEstimatePrice ? true : false}
                                    />
                                    {parseFloat(priceListing ? priceListing : `0`) <= 0 && isValidateInput && (
                                        <div className='mt-2 flex w-full items-center gap-spacing-xs'>
                                            <TooltipIcon color='var(--colors-foreground-error-primary)' size={17} />
                                            <span className='text typo-body3-reg text-colors-text-error'>
                                                {wordings?.alertValidPrice || 'Please enter a valid amount'}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                        {haveQuantity && (
                            <div className='grid w-full grid-cols-2 items-start justify-start gap-spacing-xl'>
                                <p className='typo-body2-semi text-colors-text-primary'>{wordings?.quantity}</p>
                                <InputNumber
                                    dataTestID={{
                                        increaseButton: dataTestID?.increaseQuantity,
                                        decreaseButton: dataTestID?.decreaseQuantity,
                                        input: dataTestID?.inputQuantity,
                                    }}
                                    defaultValue={quantityListing || 1}
                                    enable={true}
                                    isUseDebounce={false}
                                    maxValue={nftDetail?.ownedTotal || 1}
                                    minValue={1}
                                    onChangeValue={(value: number) => {
                                        setQuantityListing(value)
                                    }}
                                    regex={pricePattern}
                                    typeColors='tertiary'
                                    widthClass='w-full'
                                />
                            </div>
                        )}
                        <div className='grid w-full grid-cols-5 items-start justify-start gap-spacing-xl mobile:grid-rows-2'>
                            <div className='col-span-3 flex w-full flex-col items-start justify-start gap-spacing-xl mobile:col-span-5'>
                                <p className='typo-body2-semi flex items-center justify-start text-colors-text-primary'>
                                    {wordings?.duration}
                                </p>
                                {durationName && timeList && timeList?.length > 0 && (
                                    <Dropdown
                                        arrowSize={15}
                                        arrowType='chevron'
                                        colorType='tertiary'
                                        dataTestID={{
                                            optionDropdown: dataTestID?.optionDuration,
                                            itemDropdown: dataTestID?.itemDropdownDuration,
                                            arrowDropdown: dataTestID?.arrowOptionDuration,
                                        }}
                                        defaultValue={durationName}
                                        iconColor='var(--colors-foreground-secondary)'
                                        onChange={(option) => {
                                            const { result, unix } = calculateEstimateTime(option.key)
                                            setEstimateTime(result)
                                            setDurationName(option.name)
                                            setDateListing({
                                                dateStr: result,
                                                unix: unix.toString(),
                                                type: timeObjCalculate && option.key ? timeObjCalculate[option.key]?.type : '',
                                                value: timeObjCalculate && option.key ? timeObjCalculate[option.key]?.value : 0,
                                            })
                                        }}
                                        options={timeList ? timeList : []}
                                        widthClass='w-full'
                                    />
                                )}
                            </div>
                            <div className='col-span-2 flex w-full flex-col items-start justify-start gap-spacing-xl mobile:col-span-5'>
                                <p className='typo-body2-semi text-colors-text-primary'>{wordings?.expireDate}</p>
                                <div className='typo-body3-reg h-12 w-full rounded-full border border-colors-border-disabled bg-colors-background-disable p-[14px] text-colors-text-disable mobile:text-colors-foreground-disabled tablet:text-center tablet:text-colors-foreground-disabled desktop:text-center'>
                                    <p>{estimateTime}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='flex w-full flex-col items-start justify-start gap-spacing-3xl'>
                        <p className='typo-body2-semi h-8 w-full border-b border-colors-border-primary text-colors-text-primary'>
                            {wordings?.summary}
                        </p>
                        <div className='flex w-full flex-col items-center justify-start gap-2'>
                            <div className='flex w-full items-center justify-between'>
                                <p className='typo-body2-reg text-colors-text-secondary'>{wordings?.listingPrice}</p>
                                <p className='typo-body2-reg text-colors-text-secondary'>
                                    {statNumber(
                                        multiplyFloat([parseFloat(priceListing ? priceListing : `0`), quantityListing]),
                                        4,
                                    )}{' '}
                                    {currencyListing?.symbol}
                                </p>
                            </div>
                            {/* {nftDetail?.platformFee && ( */}
                            <div className='flex w-full items-center justify-between'>
                                <p className='typo-body2-reg text-colors-text-secondary'>
                                    {wordings?.platformFee} ({nftDetail?.platformFee || 0}%)
                                </p>
                                <p className='typo-body2-reg text-colors-text-secondary'>
                                    {statNumber(totalPlatformFee || 0, 4)} {currencyListing?.symbol}
                                </p>
                            </div>
                            {/* )} */}
                            {/* {nftDetail?.royaltyFee && ( */}
                            <div className='flex w-full items-center justify-between'>
                                <p className='typo-body2-reg text-colors-text-secondary'>
                                    {wordings?.royaltyFee} ({nftDetail?.royaltyFee || 0}%)
                                </p>
                                <p className='typo-body2-reg text-colors-text-secondary'>
                                    {statNumber(totalRoyaltyFee || 0, 4)} {currencyListing?.symbol}
                                </p>
                            </div>
                            {/* )} */}
                        </div>
                    </div>
                </div>

                <div className='mt-[48px] flex w-full flex-col items-start justify-start gap-spacing-3xl'>
                    <div className='flex w-full items-center justify-between'>
                        <p className='typo-body2-semi text-colors-text-primary'>{wordings?.totalEarning}</p>
                        <p className='typo-body2-semi text-colors-text-primary'>
                            {statNumber(totalEarning, 4)} {currencyListing?.symbol}
                        </p>
                    </div>

                    <div className='flex w-full items-center justify-start gap-2 mobile:hidden'>
                        <Checkbox
                            checked={isAgreement}
                            dataTestID={{ checkbox: (dataTestID?.checkBoxTerm || defaultDataTestID) + '-desktop' }}
                            onChange={(e) => {
                                setIsValidateInput(true)
                                setAgreement(e?.target?.checked)
                                onChangeAgreement && onChangeAgreement(e?.target?.checked)
                            }}
                            type='checkbox'
                        />
                        <label
                            className='typo-body3-reg cursor-pointer text-colors-text-primary'
                            htmlFor={(dataTestID?.checkBoxTerm || defaultDataTestID) + '-desktop' + '-checkbox-custom'}
                        >
                            {wordings?.agree && (
                                <Trans
                                    components={[
                                        <Link
                                            className='typo-body3-med cursor-pointer text-colors-text-brand'
                                            href={termAndConditionLink}
                                            key={0}
                                            target='_blank'
                                        />,
                                    ]}
                                    i18nKey={wordings?.agree}
                                />
                            )}
                        </label>
                    </div>

                    <div className='grid w-full grid-cols-2 items-center justify-start gap-4 mobile:hidden'>
                        <Button
                            customWidth='w-full'
                            dataTestID={{ button: dataTestID?.cancalButton }}
                            onClick={handleCloseModal}
                            type='secondary modal'
                        >
                            {wordings?.cancelButton}
                        </Button>
                        <Button
                            customWidth='w-full'
                            dataTestID={{ button: dataTestID?.submitButton }}
                            disabled={!isAgreement || parseFloat(priceListing ? priceListing : `0`) <= 0}
                            onClick={() => {
                                onSubmit(
                                    parseFloat(priceListing ? priceListing : `0`),
                                    { address: currencyListing?.contract_address || '', id: currencyListing?.id || '' },
                                    quantityListing,
                                    dateListing,
                                )
                            }}
                            type='primary'
                        >
                            {wordings?.submitButton}
                        </Button>
                    </div>
                </div>
            </div>
            <div className='absolute bottom-0 left-0 hidden w-full mobile:block'>
                <div className='relative h-full w-full'>
                    <div className='z-50 flex w-full flex-col gap-spacing-3xl bg-colors-component-buttons-secondary-foreground-hover px-4 py-6 mobile:sticky mobile:top-[100%]'>
                        <div className='flex w-full items-center justify-start gap-2'>
                            <Checkbox
                                checked={isAgreement}
                                dataTestID={{ checkbox: (dataTestID?.checkBoxTerm || defaultDataTestID) + '-mobile' }}
                                onChange={(e) => {
                                    setIsValidateInput(true)
                                    setAgreement(e?.target?.checked)
                                    onChangeAgreement && onChangeAgreement(e?.target?.checked)
                                }}
                                type='checkbox'
                            />
                            <label
                                className='typo-body3-reg cursor-pointer text-colors-text-primary'
                                htmlFor={(dataTestID?.checkBoxTerm || defaultDataTestID) + '-mobile' + '-checkbox-custom'}
                            >
                                {wordings?.agree && (
                                    <Trans
                                        components={[
                                            <a
                                                className='typo-body3-med cursor-pointer text-colors-text-brand'
                                                href={termAndConditionLink}
                                                key={0}
                                                rel='noreferrer'
                                                target='_blank'
                                            />,
                                        ]}
                                        i18nKey={wordings?.agree}
                                    />
                                )}
                            </label>
                        </div>
                        <div className='grid w-full grid-cols-2 items-center justify-start gap-4 '>
                            <Button
                                customWidth='w-full'
                                dataTestID={{ button: dataTestID?.cancalButton }}
                                onClick={handleCloseModal}
                                type='secondary modal'
                            >
                                {wordings?.cancelButton}
                            </Button>
                            <Button
                                customWidth='w-full'
                                dataTestID={{ button: dataTestID?.submitButton }}
                                disabled={!isAgreement || parseFloat(priceListing ? priceListing : `0`) <= 0}
                                onClick={() => {
                                    onSubmit(
                                        parseFloat(priceListing ? priceListing : `0`),
                                        { address: currencyListing?.contract_address || '', id: currencyListing?.id || '' },
                                        quantityListing,
                                        dateListing,
                                    )
                                }}
                                type='primary'
                            >
                                {wordings?.submitButton}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </MainModal>
    )
}

export default ListingModal

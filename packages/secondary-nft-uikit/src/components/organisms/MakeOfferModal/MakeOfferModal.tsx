import dayjs from 'dayjs'
import Trans from 'next-translate/Trans'
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'

import { multiplyFloat } from '@marketplace/secondary-nft/src/helpers/calculate-float-helper'
import { IMultiCurrencyEstimatePriceResDto } from '@marketplace/secondary-nft/src/hooks/swr-api/multiCurrencyEstimatePriceApi'
import { CurrencyApiResponseCurrency } from '@marketplace/secondary-nft/src/services/secondary/data-contracts'
import inputPattern from '@marketplace/secondary-nft/src/utils/inputPattern'
import statNumber from '@marketplace/secondary-nft/src/utils/statNumber'

import { Avatar } from '../../atoms/Avatar'
import Button from '../../atoms/Button/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { TooltipIcon } from '../../atoms/Icons/TooltipIcon'
import { VerifyIcon } from '../../atoms/Icons/VerifyIcon'
import Dropdown, { IDropdownItem } from '../../molecules/Dropdown/Dropdown'
import InputNumber from '../../molecules/InputNumber/InputNumber'
import InputWithDropDown from '../../molecules/InputWithDropDown/InputWithDropDown'
import MainModal from '../../molecules/MainModal/MainModal'
import SuggestText, { ISuggestType } from '../../molecules/SuggestText/SuggestText'

export interface ISubmitValue {
    quantity: number
    price: number
    currencyId: string
    currencyAddress: string
    startTime: number
    endTime: number
}
export interface IMakeOfferModalProps {
    visible: boolean
    onClose: () => void
    nftDetail: {
        name: string
        collectionName?: string
        src: string
        srcType: 'IMAGE' | 'VIDEO' | 'IDENTICON'
        isVerify?: boolean
    }
    timeObjCalculate?: {
        [field: string]: {
            value: number
            type: 'day' | 'week' | 'month' | 'year' | 'minute' | 'hour'
        }
    }
    wordings: {
        title: string
        setPrice?: string
        quantity?: string
        duration?: string
        expireDate?: string
        total?: string
        cancelButton?: string
        walletBalance?: string
        submitButton: string
        /** Trans tag prop namespace:key */
        agree?: string
        alertValidPrice?: string
    }
    disableSubmit: boolean
    currencyList: CurrencyApiResponseCurrency[]
    estimatePrice?: number
    estimateCurrency?: string
    multiEstimatePrice?: Record<string, IMultiCurrencyEstimatePriceResDto>
    timeList?: IDropdownItem[]
    termConditionLink: string
    quantity?: number
    total?: number
    totalCurrency?: string
    userBalance?: Record<string, number>
    onSubmit: (value: ISubmitValue) => void
    onCancel?: () => void
    onChangeDuration?: (date: { dateStr: string; type?: string; value?: number }) => void
    onChangePrice?: (price: { price?: number; currency?: string }) => void
    onChangeAgreement?: (checked: boolean) => void
    typeNFT?: '1155' | '721'
    dataTestID?: {
        checkBoxTerm: string
    }
}

const defaultDataTestID = 'make-offer-modal-default'

export const MakeOfferModal = (props: IMakeOfferModalProps) => {
    const {
        visible,
        onClose,
        nftDetail,
        currencyList,
        // estimatePrice,
        estimateCurrency,
        timeList,
        timeObjCalculate,
        termConditionLink,
        quantity = 1,
        userBalance,
        onSubmit,
        onCancel,
        onChangeDuration,
        onChangePrice,
        onChangeAgreement,
        wordings,
        multiEstimatePrice,
        typeNFT,
        dataTestID,
    } = props
    const [priceEstimate, setPriceEstimate] = useState(0)
    const [isAgreement, setAgreement] = useState<boolean>()
    const [isValidateInput, setIsValidateInput] = useState<boolean>()
    const [priceListing, setPriceListing] = useState<string>('')
    const [inputQuantity, setInputQuantity] = useState<number>(1)
    const [currencyListing, setCurrencyListing] = useState<string>()
    // currency list state using for default currency on dropdown
    const [currencyListState, setCurrencyListState] = useState<CurrencyApiResponseCurrency[]>([])
    const [estimateTime, setEstimateTime] = useState('')
    const [submitValue, setSubmitValue] = useState<ISubmitValue>({
        quantity: 1,
        price: 0,
        currencyId: currencyList?.[0]?.id || '',
        currencyAddress: currencyList?.[0]?.contract_address || '',
        startTime: Math.round(Number(new Date()) / 1000),
        endTime: 0,
    })
    const [defaultTimeList, setDefaultTimelist] = useState<string>('')

    const handleCloseModal = () => {
        onClose && onClose()
    }

    useEffect(() => {
        // Note : reset state
        if (!visible) {
            setCurrencyListState([])
            setCurrencyListing(currencyList?.[0]?.symbol || '')
            setSubmitValue({
                quantity: 1,
                price: 0,
                currencyId: currencyList?.[0]?.id || '',
                currencyAddress: currencyList?.[0]?.contract_address || '',
                startTime: Math.round(Number(new Date()) / 1000),
                endTime: 0,
            })
            setPriceEstimate(0)
            setAgreement(false)
            setPriceListing('')
            setEstimateTime('')
            setIsValidateInput(false)
            setInputQuantity(1)
            // Note : Reset Dropdown
            // reset state
            if (timeList?.[1]?.name) {
                setDefaultTimelist('')
            }
        } else {
            setCurrencyListState(currencyList)
        }
    }, [visible])

    useEffect(() => {
        // note : set default state (3 day)
        if (visible && timeObjCalculate && timeList) {
            if (timeList?.[1]?.name) {
                const result = dayjs()
                    ?.add(timeObjCalculate[timeList?.[1]?.key]?.value, timeObjCalculate[timeList?.[1]?.key]?.type)
                    ?.format('DD MMM YYYY, HH:mm A')

                setEstimateTime(result)
                setDefaultTimelist(timeList?.[1]?.name)
                setSubmitValue((val) => ({
                    ...val,
                    endTime: Math.round(
                        Number(
                            dayjs()?.add(timeObjCalculate[timeList?.[1]?.key]?.value, timeObjCalculate[timeList?.[1]?.key]?.type),
                        ) / 1000,
                    ),
                }))
            }
        }
    }, [timeObjCalculate, timeList, visible])

    // Calculate Total Price
    const totalPrice = useMemo(() => {
        if (submitValue?.quantity && priceListing) {
            return (Number(submitValue?.quantity) * 100 * Number(priceListing ? priceListing : `0`)) / 100
        }
        return 0
    }, [priceListing, submitValue?.quantity])

    const { pricePattern } = inputPattern()

    // Note : set default currency
    useEffect(() => {
        if (currencyList && currencyList?.length > 0) {
            setSubmitValue((val) => ({
                ...val,
                currencyId: currencyList?.[0]?.id as string,
                currencyAddress: currencyList?.[0].contract_address as string,
            }))
            setCurrencyListing(currencyList?.[0].symbol)
        }
    }, [currencyList])

    const [walletBalance, setWalletBalance] = useState(0)
    const [walletCurrency, setWalletCurrency] = useState(currencyList?.[0]?.symbol || '')
    useEffect(() => {
        if (currencyListing && userBalance) {
            setWalletBalance(userBalance?.[currencyListing] || 0)
        }
        if (currencyListing) {
            setWalletCurrency(currencyListing)
        }
    }, [userBalance, currencyListing])

    // calculate estimate price
    useEffect(() => {
        const walletCurrencyUpper = walletCurrency?.toUpperCase()
        const chooseEstimatePrice = multiEstimatePrice?.[walletCurrencyUpper]?.usd_value || undefined

        let result = 0
        if (chooseEstimatePrice && priceListing) {
            result = multiplyFloat([chooseEstimatePrice || 0, Number(priceListing ? priceListing : `0`)])
        }

        setPriceEstimate(result)
    }, [priceListing, walletCurrency, multiEstimatePrice])

    return (
        <MainModal
            containerClassName='py-spacing-3xl px-spacing-4xl mobile:px-spacing-xl mobile:rounded-b-none tablet:rounded-b-none '
            isChildrenOverflow={true}
            isTransform={true}
            onClose={handleCloseModal}
            outerClass='mobile:items-end mobile:justify-center tablet:items-end tablet:justify-center'
            title={wordings?.title}
            titleCss='typo-h3-semi text-colors-text-primary'
            visible={visible}
            width={660}
            widthCss='w-full'
            wrapperClassName='mobile:w-full tablet:w-full mobile:!max-h-[100dvh] tablet:!max-h-[100dvh]'
        >
            <div className='no-scrollbar flex h-full w-full flex-col items-start justify-between overflow-scroll mobile:pb-[160px]'>
                <div className='flex w-full flex-col items-start justify-start gap-spacing-3xl px-0 pt-6'>
                    <div className='flex w-full items-center justify-start gap-spacing-3xl'>
                        <Avatar circle={false} size={100} src={nftDetail?.src} type={nftDetail?.srcType} />
                        <div className='inline-block min-w-0 gap-spacing-xs text-left desktop:max-w-[350px]'>
                            <p className='typo-h4-semi truncate text-colors-text-primary mobile:line-clamp-1'>
                                {nftDetail?.name}
                            </p>
                            <p className='typo-body2-reg inline-flex items-center justify-center gap-1 align-middle text-colors-text-secondary'>
                                {nftDetail?.collectionName}
                                {nftDetail?.isVerify && (
                                    <span>
                                        <VerifyIcon size={16} />
                                    </span>
                                )}
                            </p>
                        </div>
                    </div>

                    <div className='flex w-full flex-col items-start justify-start gap-spacing-xl rounded-lg border border-colors-border-tertiary p-4 mobile:pb-6'>
                        <div className='flex w-full flex-col items-start gap-spacing-xl'>
                            <p className='typo-body2-semi text-colors-text-primary'>{wordings?.setPrice}</p>
                            {/* Note : Render input with currency list while currency list data is available */}
                            {currencyListState && currencyListState?.length > 0 && (
                                <div className='w-full'>
                                    <InputWithDropDown
                                        className='!typo-body3-reg h-12 w-full rounded-l-full border-b border-l border-t border-colors-border-tertiary bg-colors-background-tertiary px-4 py-2 text-colors-text-primary outline-none placeholder:text-colors-text-secondary disabled:border-colors-border-disable disabled:bg-colors-background-disable disabled:text-colors-text-disable'
                                        defaultDropdownValue={currencyListState?.[0]}
                                        defaultValue={priceListing}
                                        dropDownlist={currencyListState ? currencyListState : []}
                                        estimatePrice={{
                                            price: (priceEstimate && statNumber(priceEstimate, 4)) || `0`,
                                            currency: estimateCurrency,
                                        }}
                                        onChange={(e) => {
                                            setIsValidateInput(true)
                                            const price = e?.target?.value
                                            setSubmitValue((val) => ({ ...val, price: Number(price) }))
                                            setPriceListing(price)
                                            onChangePrice &&
                                                onChangePrice({ price: Number(e?.target?.value), currency: currencyListing })
                                        }}
                                        onChangeDropdown={(e) => {
                                            setSubmitValue((val) => ({
                                                ...val,
                                                currencyId: e?.id || '',
                                                currencyAddress: e?.contract_address || '',
                                            }))
                                            setCurrencyListing(e?.symbol)
                                            onChangePrice &&
                                                onChangePrice({
                                                    price: Number(priceListing ? priceListing : `0`),
                                                    currency: e?.symbol,
                                                })
                                        }}
                                        optionTextClassName='typo-body3-med'
                                        placeholder={'0'}
                                        regExp={pricePattern}
                                        visible={visible}
                                        withDropdown={currencyListState ? true : false}
                                        withEstimatePrice={priceEstimate ? true : false}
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
                        {typeNFT === '1155' && (
                            <div className='flex w-full flex-row items-start justify-between gap-spacing-xl'>
                                <p className='typo-body2-semi flex-1 text-colors-text-primary'>{wordings?.quantity}</p>
                                <div className='flex-1'>
                                    <InputNumber
                                        defaultValue={inputQuantity}
                                        isUseDebounce={false}
                                        maxValue={quantity}
                                        minValue={1}
                                        onChangeValue={(n) => {
                                            setInputQuantity(n)
                                            setSubmitValue((val) => ({ ...val, quantity: n }))
                                        }}
                                        regex={pricePattern}
                                        typeColors='tertiary'
                                        widthClass='w-full'
                                    />
                                </div>
                            </div>
                        )}
                        <div className='grid w-full grid-cols-5 items-start justify-start gap-spacing-xl mobile:flex mobile:flex-col'>
                            <div className='col-span-3 flex w-full flex-col items-start justify-start gap-spacing-xl'>
                                <p className='typo-body2-semi flex items-center justify-start gap-4 text-colors-text-primary'>
                                    {wordings?.duration}
                                </p>
                                <Dropdown
                                    arrowSize={16}
                                    arrowType='chevron'
                                    colorType='tertiary'
                                    defaultValue={defaultTimeList}
                                    iconColor='var(--colors-foreground-secondary)'
                                    onChange={(key) => {
                                        if (timeObjCalculate && key) {
                                            const startDate = Math.round(+new Date() / 1000)
                                            const endDate = Math.round(
                                                Number(
                                                    dayjs()?.add(
                                                        timeObjCalculate[key.key]?.value,
                                                        timeObjCalculate[key.key]?.type,
                                                    ),
                                                ) / 1000,
                                            )
                                            setSubmitValue((val) => ({
                                                ...val,
                                                startTime: Math.round(startDate),
                                                endTime: Math.round(endDate),
                                            }))

                                            timeList &&
                                                setDefaultTimelist(timeList?.find((i) => i?.key === key.key)?.name as string)
                                        }

                                        const result =
                                            timeObjCalculate && key
                                                ? dayjs()
                                                      ?.add(timeObjCalculate[key.key]?.value, timeObjCalculate[key.key]?.type)
                                                      ?.format('DD MMM YYYY, HH:mm A')
                                                : ''

                                        setEstimateTime(result)
                                        onChangeDuration &&
                                            onChangeDuration({
                                                dateStr: result,
                                                type: timeObjCalculate && key ? timeObjCalculate[key.key]?.type : '',
                                                value: timeObjCalculate && key ? timeObjCalculate[key.key]?.value : 0,
                                            })
                                    }}
                                    options={timeList ? timeList : []}
                                    valueTextClassName='typo-body3-reg'
                                    widthClass='w-full'
                                />
                            </div>
                            <div className='col-span-2 flex w-full flex-col items-start justify-start gap-spacing-xl'>
                                <p className='typo-body2-semi text-colors-text-primary'>{wordings?.expireDate}</p>
                                <div className='h-12 w-full rounded-full border border-colors-foreground-disabled bg-colors-background-disable p-[14px] text-sm'>
                                    <p className='text-center text-colors-text-disable mobile:text-left mobile:text-colors-foreground-disabled tablet:text-colors-foreground-disabled'>
                                        {estimateTime}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='mt-6 flex w-full flex-col items-start justify-start gap-spacing-3xl'>
                    <div className='flex w-full items-center justify-between'>
                        <p className='typo-body2-semi text-colors-text-primary'>{wordings?.walletBalance}</p>
                        <p className='typo-body2-med text-colors-text-primary'>
                            {/^\d*\.?\d*$/.test(`${walletBalance}`) ? (
                                <>
                                    {statNumber(walletBalance, 4)} {walletCurrency}
                                </>
                            ) : (
                                <>
                                    {/* Note : wait statNumber update */}
                                    {Number(Number(walletBalance).toFixed(4))} {walletCurrency}
                                </>
                            )}
                        </p>
                    </div>
                    <div className='flex w-full items-center justify-between'>
                        <p className='typo-body2-semi text-colors-text-primary'>{wordings?.total}</p>
                        <p className='typo-body2-semi text-colors-text-primary'>
                            {statNumber(totalPrice, 4)} {currencyListing}
                        </p>
                    </div>

                    <SuggestText
                        listText={['Offer will be disabled if the remaining wallet balance is insufficient.']}
                        type={ISuggestType.Warning}
                    />

                    <div className='flex w-full items-center justify-start gap-2 mobile:hidden'>
                        <Checkbox
                            checked={isAgreement}
                            dataTestID={{ checkbox: (dataTestID?.checkBoxTerm || defaultDataTestID) + '-desktop' }}
                            onChange={(e) => {
                                setAgreement(e?.target?.checked)
                                setIsValidateInput(true)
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
                                            href={termConditionLink}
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
                        <Button customWidth='w-full' onClick={onCancel} type='secondary modal'>
                            <p className='typo-body2-semi'>{wordings?.cancelButton}</p>
                        </Button>
                        <Button
                            customWidth='w-full'
                            disabled={
                                totalPrice > walletBalance ||
                                !isAgreement ||
                                Number(priceListing ? priceListing : `0`) <= 0 ||
                                priceListing === ''
                            }
                            onClick={() => {
                                onSubmit(submitValue)
                            }}
                            type='primary'
                        >
                            <p className='typo-body2-semi'>{wordings?.submitButton}</p>
                        </Button>
                    </div>
                </div>
            </div>
            <div className='absolute bottom-0 left-0 hidden w-full mobile:block'>
                <div className='relative h-full w-full'>
                    <div className='z-50 flex w-full flex-col gap-spacing-3xl bg-colors-background-tertiary px-4 py-6 mobile:sticky mobile:top-[100%]'>
                        <div className='flex w-full items-center justify-start gap-2'>
                            <Checkbox
                                checked={isAgreement}
                                dataTestID={{ checkbox: (dataTestID?.checkBoxTerm || defaultDataTestID) + '-mobile' }}
                                onChange={(e) => {
                                    setAgreement(e?.target?.checked)
                                    setIsValidateInput(true)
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
                                            <Link
                                                className='typo-body3-med cursor-pointer text-colors-text-brand'
                                                href={termConditionLink}
                                                key={0}
                                                target='_blank'
                                            />,
                                        ]}
                                        i18nKey={wordings?.agree}
                                    />
                                )}
                            </label>
                        </div>
                        <div className='grid w-full grid-cols-2 items-center justify-start gap-4'>
                            <Button customWidth='w-full' onClick={onCancel} type='secondary modal'>
                                <p className='typo-body2-semi'>{wordings?.cancelButton}</p>
                            </Button>
                            <Button
                                customWidth='w-full'
                                disabled={
                                    totalPrice > walletBalance ||
                                    !isAgreement ||
                                    Number(priceListing ? priceListing : `0`) <= 0 ||
                                    priceListing === ''
                                }
                                onClick={() => {
                                    onSubmit(submitValue)
                                }}
                                type='primary'
                            >
                                <p className='typo-body2-semi'>{wordings?.submitButton}</p>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </MainModal>
    )
}

export default MakeOfferModal

import Trans from 'next-translate/Trans'
import Link from 'next/link'
import { useMemo, useState } from 'react'

import { Avatar } from '../../atoms/Avatar'
import Button from '../../atoms/Button/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { IMainModalProps } from '../../molecules/MainModal'
import MainModal from '../../molecules/MainModal/MainModal'

export interface ISweepFloorSummaryRow {
    name: string
    image: string
    price: {
        price: string
        currency: string
        usd?: string
    }
}
export interface ISweepFloorSummaryModalProps extends IMainModalProps {
    nftList: ISweepFloorSummaryRow[]
    wordings: {
        items: string
        floorPrice: string
        total: string
        agree: string
        cancel: string
        buy: string
        insufficientBalance: string
    }
    total: {
        price: number
        currency: string
    }
    termAndConditionLink: string
    isBalanceInsufficient: boolean
    onSubmit: () => void
    /** Optional slot rendered in place of the total text (e.g. payment token dropdown) */
    totalSelector?: React.ReactNode
}

const defaultDataTestID = 'sweep-floor-summary-modal-default'

export const SweepFloorSummaryModal = (props: ISweepFloorSummaryModalProps) => {
    const { nftList, onClose, title, visible, wordings, total, termAndConditionLink, isBalanceInsufficient, onSubmit, totalSelector } = props

    const [isAgreement, setAgreement] = useState<boolean>(false)

    const buyButtonDisabled = useMemo(() => {
        return !isAgreement || isBalanceInsufficient
    }, [isAgreement, isBalanceInsufficient])

    return (
        <MainModal
            closeIconClassName='!w-[12px] !h-[28px]'
            containerClassName='flex flex-column !bg-colors-background-tertiary'
            isShowCloseButton={true}
            onClose={onClose}
            outerWrapperClassName='mobile:!overflow-y-scroll'
            title={<p className='typo-h3-semi text-colors-text-primary mobile:typo-body1-semi'>{title}</p>}
            titleContainerClassName='!items-center'
            visible={visible}
            widthCss='desktop:min-w-[520px] tablet:min-w-[520px] w-full mobile:!max-h-none py-[32px] desktop:px-[32px] px-[20px] max-w-[520px] mobile:max-w-[340px]'
        >
            <div className='mb-2 mt-9 flex flex-row items-center justify-between'>
                <p className='typo-body3-reg font-[400] text-colors-text-secondary'>{wordings?.items}</p>
                <p className='typo-body3-reg font-[400] text-colors-text-secondary'>{wordings?.floorPrice}</p>
            </div>
            <div className='no-scrollbar flex max-h-[275px] max-w-full flex-col gap-y-2 overflow-x-hidden overflow-y-scroll'>
                {nftList?.map((nft: ISweepFloorSummaryRow, i) => {
                    return (
                        <div
                            className='no-scrollbar flex min-h-[54px] max-w-full flex-row items-center justify-between overflow-x-scroll'
                            key={`sweep-floor-summary-nft-${i}`}
                        >
                            <div className='flex min-w-[100px] max-w-full flex-row items-center gap-[17px] truncate mobile:mr-[27px] tablet:mr-[27px] desktop:mr-[31px]'>
                                <Avatar
                                    circle={false}
                                    cloudFlareHeight={60}
                                    cloudFlareWidth={60}
                                    quality={54}
                                    radius='rounded-lg'
                                    sectionClassName='w-fit'
                                    size={54}
                                    src={nft?.image}
                                    type='IMAGE'
                                />
                                <p className='typo-body3-semi max-w-full truncate text-colors-text-primary'>{nft?.name}</p>
                            </div>
                            <div className='flex max-w-full flex-row flex-nowrap items-center justify-end gap-2'>
                                <p className='typo-body2-semi max-w-full whitespace-nowrap text-colors-text-primary'>
                                    {nft?.price?.price} {nft?.price?.currency}
                                </p>
                                {nft?.price?.usd && (
                                    <p className='typo-small-reg whitespace-nowrap text-colors-foreground-tertiary'>
                                        {`${nft?.price?.usd?.includes('<') ? '' : '≈'} ${nft?.price?.usd} USD`}
                                    </p>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>
            <div className='mb-5 mt-9 border-t border-colors-foreground-disabled opacity-10' />
            <div className='flex flex-col gap-2'>
                <div className='flex flex-row items-center justify-between'>
                    <p className='typo-body2-semi text-colors-text-primary'>{wordings?.total}</p>
                    {totalSelector ?? (
                        <p className='typo-body2-semi text-colors-text-secondary'>{`${total?.price} ${total?.currency}`}</p>
                    )}
                </div>
            </div>
            <>
                {isBalanceInsufficient && (
                    <p className='typo-body3-reg text-end text-colors-text-error'>{wordings?.insufficientBalance}</p>
                )}
            </>
            <div className='my-5 flex w-full items-center justify-start gap-2'>
                <Checkbox
                    checked={isAgreement}
                    dataTestID={{ checkbox: defaultDataTestID }}
                    onChange={(e) => {
                        setAgreement(e?.target?.checked)
                    }}
                    type='checkbox'
                />
                <label
                    className='typo-body3-reg cursor-pointer leading-6 text-colors-text-primary'
                    htmlFor={defaultDataTestID + '-checkbox-custom'}
                >
                    <Trans
                        components={[
                            <Link
                                className='typo-body3-med cursor-pointer leading-6 text-colors-text-brand'
                                href={termAndConditionLink}
                                key={0}
                                target='_blank'
                            />,
                        ]}
                        i18nKey={wordings?.agree}
                    />
                </label>
            </div>
            <div className='flex flex-row gap-4'>
                <Button customWidth='w-full' onClick={onClose} type='secondary modal'>
                    <p className='typo-body2-semi text-colors-foreground-secondary'>{wordings?.cancel}</p>
                </Button>
                <Button
                    className='disabled:!bg-colors-border-disabled'
                    customWidth='w-full'
                    disabled={buyButtonDisabled}
                    onClick={() => {
                        onSubmit()
                    }}
                    type='primary'
                >
                    <p
                        className={`typo-body2-semi ${
                            buyButtonDisabled
                                ? 'text-colors-component-buttons-secondary-border-hover'
                                : 'text-colors-text-on-brand'
                        }`}
                    >
                        {wordings?.buy}
                    </p>
                </Button>
            </div>
        </MainModal>
    )
}

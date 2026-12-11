import Trans from 'next-translate/Trans'
import Link from 'next/link'
import { useState } from 'react'

import { Avatar } from '../../atoms/Avatar'
import Button from '../../atoms/Button/Button'
import { Checkbox } from '../../atoms/Checkbox'
import { VerifyIcon } from '../../atoms/Icons/VerifyIcon'
import { IMainModalProps } from '../../molecules/MainModal'
import MainModal from '../../molecules/MainModal/MainModal'

export interface IMintModalProps extends IMainModalProps {
    dropName: string
    dropImage: string
    collectionName: string
    isVerify?: boolean
    amount: number
    totalPrice: string
    totalPriceCurrency: string
    mintingFeeCurrency: string
    estimateTotalUSD?: string
    estimateMintingFeeUSD?: number | string
    termAndConditionLink: string
    onSubmit: () => void
    wordings: {
        amount: string
        mintingPrice: string
        agreement: string
        cancel: string
        mint: string
        mintingFee: string
        insufficientBalance: string
    }
    isBalanceInsufficient: boolean
    mintingFee: string
}

const defaultDataTestID = 'mint-modal-default'

export const MintModal = (props: IMintModalProps) => {
    const {
        onClose,
        title,
        visible,
        dropName,
        dropImage,
        collectionName,
        isVerify,
        amount,
        totalPrice,
        mintingFeeCurrency,
        totalPriceCurrency,
        estimateTotalUSD,
        estimateMintingFeeUSD,
        termAndConditionLink = '',
        isBalanceInsufficient,
        onSubmit,
        wordings,
        mintingFee,
    } = props
    const [isAgreement, setAgreement] = useState<boolean>(false)

    return (
        <MainModal
            closeIconClassName='!w-[12px] !h-[28px]'
            containerClassName='flex flex-column gap-6 py-6 px-8'
            isChildrenOverflow={true}
            onClose={onClose}
            title={title}
            titleCss='typo-h3-semi text-colors-text-primary'
            visible={visible}
            widthCss={'desktop:max-w-[660px] mobile:w-[calc(100%-32px)] tablet:max-w-[660px]'}
            wrapperClassName='mobile:w-full tablet:w-full flex items-center justify-center'
        >
            <div className='no-scrollbar flex flex-col gap-6 overflow-scroll'>
                <div className='flex flex-row items-center gap-6 mobile:gap-2'>
                    <Avatar
                        circle={false}
                        cloudFlareHeight={160}
                        cloudFlareWidth={160}
                        imageClassName='min-w-[100px] min-h-[100px] mobile:min-w-[60px] mobile:min-h-[60px]'
                        quality={80}
                        radius='rounded-lg'
                        sectionClassName='w-fit'
                        src={dropImage}
                        type='IMAGE'
                    />
                    <div className='flex flex-col'>
                        <p className='typo-h4-semi text-colors-text-primary'>{dropName}</p>
                        <p className='typo-body2-reg flex flex-row items-center text-colors-text-secondary'>
                            {collectionName}
                            {isVerify && (
                                <span className='ml-2 flex items-center justify-center mobile:ml-1'>
                                    <VerifyIcon size={16} />
                                </span>
                            )}
                        </p>
                    </div>
                </div>
                <div className='flex flex-col gap-4 mobile:gap-2'>
                    <div className='flex flex-row justify-between'>
                        <p className='typo-body2-semi text-colors-text-primary mobile:typo-body3-semi'>
                            {wordings?.amount}
                        </p>
                        <p className='typo-body2-med text-colors-text-primary mobile:typo-body3-med'>{amount}</p>
                    </div>
                    <hr className='border-t border-white opacity-10' />
                    <div className='flex flex-row justify-between'>
                        <p className='typo-body2-semi text-colors-text-primary mobile:typo-body3-semi'>
                            {wordings?.mintingFee}
                        </p>
                        <p className='typo-body2-med text-colors-text-primary mobile:typo-body3-med'>
                            {`${mintingFee} ${mintingFeeCurrency}`}
                            {!!estimateMintingFeeUSD && (
                                <span className='typo-body3-reg text-colors-text-tertiary'>
                                    {` (${
                                        typeof estimateMintingFeeUSD === 'string' && estimateMintingFeeUSD?.includes('<')
                                            ? `${estimateMintingFeeUSD?.replace('< ', '< $')})`
                                            : `~ $${estimateMintingFeeUSD})`
                                    }`}
                                </span>
                            )}
                        </p>
                    </div>
                    <div className='flex flex-col gap-2'>
                        <div className='flex flex-row justify-between'>
                            <p className='typo-body2-semi text-colors-text-primary mobile:typo-body3-semi'>
                                {wordings?.mintingPrice}
                            </p>
                            <p className='typo-body2-med text-colors-text-primary mobile:typo-body3-med'>
                                {`${totalPrice} ${totalPriceCurrency}`}
                                {!!estimateTotalUSD && (
                                    <span className='typo-body3-reg text-colors-text-tertiary'>
                                        {` (${
                                            typeof estimateTotalUSD === 'string' && estimateTotalUSD?.includes('<')
                                                ? `${estimateTotalUSD?.replace('< ', '< $')})`
                                                : `~ $${estimateTotalUSD})`
                                        }`}
                                    </span>
                                )}
                            </p>
                        </div>
                        {isBalanceInsufficient && (
                            <p className='typo-small-reg text-end text-colors-text-error'>{wordings.insufficientBalance}</p>
                        )}
                    </div>
                </div>
                <div className='flex w-full items-center justify-start gap-2'>
                    <Checkbox
                        checked={isAgreement}
                        dataTestID={{ checkbox: defaultDataTestID }}
                        onChange={(e) => {
                            setAgreement(e?.target?.checked)
                        }}
                        type='checkbox'
                    />
                    <label
                        className='typo-body3-reg cursor-pointer text-colors-text-primary mobile:typo-small-reg'
                        htmlFor={defaultDataTestID + '-checkbox-custom'}
                    >
                        <Trans
                            components={[
                                <Link
                                    className='typo-body3-med cursor-pointer text-colors-text-brand mobile:typo-small-reg'
                                    href={termAndConditionLink}
                                    key={0}
                                    target='_blank'
                                />,
                            ]}
                            i18nKey={wordings?.agreement}
                        />
                    </label>
                </div>
                <div className='flex flex-row gap-4'>
                    <Button customWidth='w-full' onClick={onClose} type='secondary modal'>
                        <p className='typo-body2-semi text-colors-foreground-secondary'>{wordings?.cancel}</p>
                    </Button>
                    <Button
                        customWidth='w-full'
                        disabled={!isAgreement || isBalanceInsufficient}
                        onClick={() => {
                            onSubmit()
                        }}
                        type='primary'
                    >
                        <p className='typo-body2-semi'>{wordings?.mint}</p>
                    </Button>
                </div>
            </div>
        </MainModal>
    )
}

export default MintModal

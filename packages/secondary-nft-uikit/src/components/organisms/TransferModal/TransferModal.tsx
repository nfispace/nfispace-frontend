import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useState } from 'react'

import { ISuggestType } from '../../molecules/SuggestText/SuggestText'
const Avatar = dynamic(() => import('../../atoms/Avatar/Avatar'))
const Button = dynamic(() => import('../../atoms/Button/Button'))
const TooltipIcon = dynamic(() => import('../../atoms/Icons/TooltipIcon/TooltipIcon'))
const VerifyIcon = dynamic(() => import('../../atoms/Icons/VerifyIcon/VerifyIcon'))
const Input = dynamic(() => import('../../molecules/Input/Input'))
const InputNumber = dynamic(() => import('../../molecules/InputNumber/InputNumber'))
const MainModal = dynamic(() => import('../../molecules/MainModal/MainModal'))
const SuggestText = dynamic(() => import('../../molecules/SuggestText/SuggestText'))

export interface ITransferModalProps {
    visible: boolean
    haveQuantity?: boolean
    onClose: () => void
    nftDetail: {
        name: string
        collectionName?: string
        src: string
        srcType: 'IMAGE' | 'VIDEO' | 'IDENTICON'
        isVerify?: boolean
        ownedTotal: number
        nftType?: string //'kap721' | 'kap1155'
    }
    wordings: {
        title: string
        transferTo: string
        cancelButton?: string
        walletPlaceholder: string
        submitButton: string
        quantity: string
        available: string
    }
    onSubmit: (toContract?: string, qty?: number) => void
    regExp: RegExp
    walletAddressCurrentUser: string
}

export const TransferModal = (props: ITransferModalProps) => {
    const { visible, nftDetail, haveQuantity, onSubmit, onClose, wordings, regExp, walletAddressCurrentUser } = props
    const { t } = useTranslation()

    const [toContract, setToContract] = useState(``)
    const [qty, setQty] = useState(1)
    const [resetQuantity, setResetQuantity] = useState<boolean>(false)
    const [error, setError] = useState<{
        isError: boolean
        message: string
    }>({ isError: false, message: '' })
    const handleCloseModal = () => {
        // Note : clear state
        setToContract('')
        setResetQuantity(!resetQuantity)
        setError({ isError: false, message: '' })
        onClose && onClose()
    }

    const handleChangeReceivedAddress = async (address: string) => {
        // Note : Validate and set error message
        const { isAddress } = await import('@ethersproject/address')
        const isSelfTransfer = address?.toLowerCase() === walletAddressCurrentUser?.toLowerCase()
        const isValidAddress = isAddress(address)

        const error = isSelfTransfer
            ? { isError: true, message: t('secondary:ERROR_TRANSFER_TO_YOUR_WALLET') }
            : isValidAddress
            ? { isError: false, message: '' }
            : { isError: true, message: t('secondary:ERROR_TRANSFER_WRONG_ADDRESS') }

        // Note : Update State
        setToContract(address)
        setError(error)
    }

    return (
        <MainModal
            containerClassName='p-spacing-3xl mobile:rounded-b-none tablet:rounded-b-none'
            isTransform={true}
            onClose={handleCloseModal}
            outerClass='mobile:items-end mobile:justify-center tablet:items-end tablet:justify-center'
            title={wordings?.title}
            titleCss='typo-h3-semi text-colors-text-primary'
            visible={visible}
            widthCss={'desktop:w-[660px] w-full'}
            wrapperClassName='mobile:w-full tablet:w-full'
        >
            <div className='flex w-full flex-col items-start justify-between gap-spacing-3xl' id='transfer-container'>
                <div className='flex w-full flex-col items-start justify-start gap-spacing-3xl px-0 pt-6'>
                    <div className='flex items-center justify-start gap-spacing-3xl'>
                        <Avatar circle={false} radius='rounded-[8px]' size={100} src={nftDetail?.src} type={nftDetail?.srcType} />
                        <div className='inline-block gap-spacing-xs text-left'>
                            <p className='typo-h4-semi text-colors-text-primary'>{nftDetail?.name}</p>
                            <p className='typo-body2-reg inline-flex items-center justify-center gap-1 align-middle text-colors-text-secondary'>
                                {nftDetail?.collectionName}
                                {nftDetail?.isVerify && (
                                    <span>
                                        <VerifyIcon size={16} />
                                    </span>
                                )}
                            </p>
                            {haveQuantity && nftDetail?.nftType !== 'kap721' && (
                                <p className='typo-body2-reg text-colors-text-secondary'>
                                    {wordings.available} <span>{nftDetail?.ownedTotal}</span>
                                </p>
                            )}
                        </div>
                    </div>

                    <div className='flex w-full flex-col items-start justify-start gap-spacing-xs'>
                        <p className='typo-body2-semi text-colors-text-primary'>{wordings?.transferTo}</p>
                        <Input
                            className={`${
                                error?.isError
                                    ? `h-12 w-full border border-colors-border-error shadow-shadow-xs focus:shadow-focus-ring-ring-error`
                                    : `h-12 w-full border border-colors-border-primary focus:border-colors-border-brand-solid focus:shadow-focus-ring-ring-brand`
                            } typo-body2-reg z-0 rounded-radius-full bg-transparent px-spacing-xl py-spacing-md text-colors-text-primary outline-none placeholder:text-colors-text-secondary focus:placeholder:text-[#7d7d7d] disabled:border-colors-border-tertiary disabled:text-colors-text-disable`}
                            dataTestID={{
                                input: 'input-transfer',
                                closeButton: 'close-button-input-transfer',
                                hint: 'hint-input-transfer',
                            }}
                            defaultValue={toContract}
                            onChange={(event) => {
                                handleChangeReceivedAddress(event?.target?.value)
                            }}
                            placeholder={wordings?.walletPlaceholder}
                            type='text'
                        />
                        {error?.isError && (
                            <div className='flex h-5 flex-row gap-spacing-xs text-center'>
                                <TooltipIcon color='var(--colors-text-error)' size={20} />
                                <p className='typo-body3-reg text-center text-colors-text-error'>{error?.message}</p>
                            </div>
                        )}
                    </div>
                    {haveQuantity && nftDetail?.nftType !== 'kap721' && (
                        <div className='grid w-full grid-cols-2 items-start justify-start gap-spacing-xl'>
                            <p className='typo-body2-semi text-colors-text-primary'>{wordings?.quantity}</p>
                            <InputNumber
                                defaultValue={1}
                                enable={true}
                                isUseDebounce={false}
                                maxValue={nftDetail?.ownedTotal}
                                minValue={1}
                                onChangeValue={(value: number) => {
                                    setQty(value)
                                }}
                                regex={regExp}
                                resetValue={resetQuantity}
                                typeColors='tertiary'
                                widthClass='w-full'
                            />
                        </div>
                    )}
                </div>

                <SuggestText
                    listText={[
                        'Items sent to wrong address cannot be recovered.',
                        'If you transfer NFTs to a wallet that does not support this collection, they may not be displayed there.',
                    ]}
                    type={ISuggestType.Warning}
                />

                <div className='grid w-full grid-cols-2 items-center justify-start gap-4'>
                    <Button
                        childrenClassName='typo-body2-semi'
                        customWidth='w-full'
                        onClick={handleCloseModal}
                        type='secondary modal'
                    >
                        {wordings?.cancelButton}
                    </Button>
                    <Button
                        childrenClassName='typo-body2-semi'
                        customWidth='w-full'
                        // Noted: if not have received wallet address or wallet address not valid will disabled button
                        disabled={error?.isError || toContract === ''}
                        onClick={() => {
                            onSubmit(toContract, qty)
                            setToContract('')
                            setResetQuantity(true)
                            setError({ isError: false, message: '' })
                        }}
                        type='primary'
                    >
                        {wordings?.submitButton}
                    </Button>
                </div>
            </div>
        </MainModal>
    )
}

export default TransferModal

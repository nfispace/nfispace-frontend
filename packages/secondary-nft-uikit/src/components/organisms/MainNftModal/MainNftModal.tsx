import Link from 'next/link'

import ImageCDN from '../../../helpers/imageCDNWithMedia'
import Button from '../../atoms/Button/Button'
import MainModal, { IMainModalProps } from '../../molecules/MainModal/MainModal'

export interface IMainNftData {
    name: string
    value: JSX.Element | string
    valueClassName?: string
    nameClassName?: string
}

export interface IMainNftModalProps extends IMainModalProps {
    /** nft name */
    name: string

    /** nft desc */
    description: string

    /** nft image */
    image: string

    /** link redirect page */
    link?: string

    /** example qty  , transaction */
    firstGroupItems?: Array<IMainNftData>

    /** example total , summary  */
    secondGroupItems?: Array<IMainNftData>

    disablePrimaryButton?: boolean
    /** any action */
    onClickPrimaryButton: () => void

    disableSecondaryButton?: boolean
    /** close , cancel */
    onClickSecondaryButton?: () => void

    wordings: {
        primaryButtonText: string
        secondaryButtonText: string
        insufficientBalanceText?: string
    }

    isBalanceInsufficient?: boolean

    /** Optional slot rendered between firstGroupItems and secondGroupItems (full width) */
    extraContent?: React.ReactNode
}

export const MainNftModal = (props: IMainNftModalProps) => {
    const {
        name,
        description,
        image,
        disablePrimaryButton = false,
        onClickPrimaryButton,
        disableSecondaryButton = false,
        onClickSecondaryButton,
        firstGroupItems,
        secondGroupItems,
        wordings,
        link,
        isBalanceInsufficient,
        extraContent,
        ...rest
    } = props

    return (
        <MainModal onClose={rest?.onClose} title={rest.title} visible={rest?.visible} widthCss='w-[340px]' {...rest}>
            <div className='mt-[16px] flex flex-col items-center gap-spacing-xl desktop:gap-spacing-xl'>
                <div className='relative aspect-square max-h-[154px] w-full max-w-[154px] overflow-hidden rounded-lg desktop:max-w-[154px]'>
                    {/* border inline */}
                    <div className={`absolute left-0 top-0 z-10 h-full w-full rounded-lg border border-[#00000014]`}></div>
                    <ImageCDN
                        alt={`modal-image-${name}`}
                        className='object-cover'
                        fill
                        key={`modal-image-${name}`}
                        src={image}
                        unoptimized
                    />
                </div>
                <div className='flex w-full max-w-[154px] flex-col items-center desktop:max-w-[154px]'>
                    <div className='typo-body2-semi w-full truncate text-center text-colors-text-primary'>{name}</div>
                    <div className='typo-small-semi w-full truncate text-center text-colors-text-secondary'>{description}</div>
                </div>
                {firstGroupItems && (
                    <div className='flex w-full flex-col gap-2'>
                        {firstGroupItems?.map((v, i) => (
                            <div className='flex justify-between' key={`first-group-${i}`}>
                                <div className='typo-body3-reg text-colors-text-secondary'>{v?.name}</div>
                                <div className='typo-body3-med text-colors-text-primary'>{v?.value}</div>
                            </div>
                        ))}
                    </div>
                )}
                {extraContent && <div className='flex w-full flex-col'>{extraContent}</div>}
                {secondGroupItems && (
                    <div className='flex w-full flex-col gap-2 border-t border-colors-border-primary pt-2'>
                        {secondGroupItems?.map((v, i) => (
                            <div className='flex justify-between' key={`first-group-${i}`}>
                                <div className='typo-body2-semi text-colors-text-primary'>{v?.name}</div>
                                <div
                                    className={`${
                                        v?.valueClassName ? v?.valueClassName : 'typo-body2-semi text-colors-text-primary'
                                    } `}
                                >
                                    {v?.value}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                {isBalanceInsufficient ? (
                    <div className='flex h-max w-full justify-end'>
                        <p className='typo-small-reg text-colors-text-error'>{wordings?.insufficientBalanceText}</p>
                    </div>
                ) : null}
                <div className='flex w-full flex-col gap-4'>
                    {link ? (
                        <Link href={link}>
                            <Button
                                customWidth={`w-full`}
                                disabled={isBalanceInsufficient || disablePrimaryButton}
                                onClick={onClickPrimaryButton}
                                type='primary'
                            >
                                <span className='typo-body2-semi text-colors-text-on-brand'>
                                    {wordings?.primaryButtonText}
                                </span>
                            </Button>
                        </Link>
                    ) : (
                        <Button
                            customWidth={`w-full`}
                            disabled={isBalanceInsufficient || disablePrimaryButton}
                            onClick={onClickPrimaryButton}
                            type='primary'
                        >
                            <span className='typo-body2-semi text-colors-text-on-brand'>{wordings?.primaryButtonText}</span>
                        </Button>
                    )}

                    {onClickSecondaryButton && (
                        <Button
                            customWidth={`w-full`}
                            disabled={disableSecondaryButton}
                            onClick={onClickSecondaryButton}
                            type='secondary'
                        >
                            <span className='typo-body2-semi text-colors-component-buttons-secondary-foreground'>
                                {wordings?.secondaryButtonText}
                            </span>
                        </Button>
                    )}
                </div>
            </div>
        </MainModal>
    )
}

export default MainNftModal

import Button from '../../atoms/Button/Button'
import { IDropStatusProps } from '../../molecules/DropStatus'
import InputNumber from '../../molecules/InputNumber/InputNumber'

export interface IMintButtonStage {
    tokenStandard: string
    mint: { price: string; currency: string; amount: number; remaining: number; limit: number }
    estimate: { price: string; currency: string }
    wordings: {
        /** ex. public stage , or dynamic by round name */
        mintingNowTitle: string
        tokenStandard: string
        mintPrice: string
        mintSoldOut: string
        mintSoldOutescription: string
        mintEnd: string
        mintEndDescription: string
        connectWalletButton: string
        mintButton: string
        viewCollectionButton: string
        notEligible: string
        remainingQuota: string
        mintDurationEnded: string
        mintStart: string
        allItemMinted: string
    }
    onChangeMintingAmount: (amount: number) => void
    disabledMintButton: boolean
    onClickMint: () => void
    dropStatus: IDropStatusProps['dropStatus']
    onClickViewCollection: () => void
    isEligible: boolean
    isLoggedIn: boolean
    maxMintAmount: number
    isLimit: boolean
}

const MintButtonStage = (props: IMintButtonStage) => {
    const {
        tokenStandard,
        mint,
        estimate,
        wordings,
        onChangeMintingAmount,
        disabledMintButton,
        onClickMint,
        dropStatus,
        onClickViewCollection,
        isEligible,
        isLoggedIn,
        maxMintAmount,
        isLimit,
    } = props

    return (
        <div className='relative z-30 flex w-full max-w-[880px] flex-col gap-8 overflow-hidden rounded-2xl p-6 tablet:p-4'>
            {/* Mobile only */}
            <div className='has-[.no-padding]:p-0 mobile:fixed mobile:bottom-0 mobile:left-0 mobile:z-30 mobile:w-full mobile:bg-[#1B1C1BCC] mobile:p-4 mobile:backdrop-blur-[32px] tablet:hidden desktop:hidden'>
                <div className='flex w-full flex-row items-center gap-4'>
                    {dropStatus === 'MINTING_NOW' && (
                        <>
                            {isEligible || !isLoggedIn ? (
                                <>
                                    <InputNumber
                                        defaultValue={mint?.amount}
                                        heightClass='h-[40px] !border-[#666666] !bg-transparent'
                                        iconColor={{
                                            disable: 'text-colors-text-disable',
                                            lessThanMax: 'text-colors-text-primary',
                                            max: 'text-colors-foreground-tertiary',
                                        }}
                                        isUseDebounce={false}
                                        maxValue={maxMintAmount}
                                        minValue={1}
                                        onChangeValue={(value) => {
                                            onChangeMintingAmount(value)
                                        }}
                                        widthClass='min-w-[205px] mobile:min-w-[140px] tablet:min-w-[174px]'
                                    />
                                    {/* action button */}
                                    <Button
                                        childrenClassName={disabledMintButton ? 'text-colors-text-disable' : ''}
                                        customHeight='disabled:text-colors-component-toggle-button-foreground-disabled h-[40px] shadow-[0_0_10px_0_rgba(16,24,40,0.04)] disabled:text-colors-component-toggle-button-foreground-disabled'
                                        disabled={disabledMintButton}
                                        onClick={onClickMint}
                                    >
                                        {wordings?.mintButton}
                                    </Button>
                                </>
                            ) : (
                                <p className='typo-body2-reg w-full text-center text-colors-text-primary'>
                                    {wordings?.notEligible}
                                </p>
                            )}
                        </>
                    )}
                    {dropStatus === 'UPCOMING' && <div className='no-padding' />}
                    {(dropStatus === 'MINT_ENDED' || dropStatus === 'SOLD_OUT') && (
                        <Button customHeight='h-[40px] shadow-[0_0_10px_0_rgba(16,24,40,0.04)]' onClick={onClickViewCollection}>
                            {wordings?.viewCollectionButton}
                        </Button>
                    )}
                </div>
            </div>
            {dropStatus === 'MINTING_NOW' && (
                <>
                    <div className='z-10 flex flex-col gap-spacing-md'>
                        {/* Note : container title */}
                        {/* title , switch display by condition */}
                        <div className='typo-h4-med text-colors-text-primary mobile:typo-body2-med tablet:typo-body1-med'>
                            {wordings?.mintingNowTitle}
                        </div>

                        {/* Note : divider */}
                        <div className='border-t border-[#FFFFFF1A]' />

                        {/* Note : container detail list */}
                        <div className='flex flex-col gap-spacing-xl text-right'>
                            {/* total standard */}
                            <div className='typo-body3-reg flex items-center justify-between text-colors-text-primary desktop:typo-body2-reg'>
                                <div>{wordings?.tokenStandard}</div>
                                <div>{tokenStandard}</div>
                            </div>
                            {/* mint price, estimate price */}
                            <div className='typo-body1-semi flex items-start justify-between text-colors-text-primary tablet:typo-body2-semi'>
                                <div>{wordings?.mintPrice}</div>
                                <div>
                                    <div>{`${mint?.price} ${mint?.currency}`}</div>
                                    {/* example: ~ $10.34 */}
                                    {!!estimate?.price && (
                                        <div className='typo-small-reg text-colors-text-secondary desktop:typo-body3-reg'>
                                            {` ${
                                                typeof estimate?.price === 'string' && estimate?.price?.includes('<')
                                                    ? `${estimate?.price?.replace('< ', `< ${estimate?.currency}`)}`
                                                    : `~ ${estimate?.currency}${estimate?.price}`
                                            }`}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='z-10 flex w-full items-center gap-spacing-xl mobile:hidden'>
                        {/* input number */}
                        <InputNumber
                            defaultValue={mint?.amount}
                            heightClass='h-[40px] !border-[#666666] !bg-transparent'
                            iconColor={{
                                disable: 'text-colors-text-disable',
                                lessThanMax: 'text-colors-text-primary',
                                max: 'text-colors-foreground-tertiary',
                            }}
                            isUseDebounce={false}
                            maxValue={maxMintAmount}
                            minValue={1}
                            onChangeValue={(value) => {
                                onChangeMintingAmount(value)
                            }}
                            widthClass='min-w-[205px] mobile:min-w-[140px] tablet:min-w-[174px]'
                        />
                        {/* action button */}
                        <Button
                            childrenClassName={disabledMintButton ? 'text-colors-text-disable' : ''}
                            customHeight='disabled:text-colors-component-toggle-button-foreground-disabled h-[40px] shadow-[0_0_10px_0_rgba(16,24,40,0.04)] disabled:text-colors-component-toggle-button-foreground-disabled'
                            disabled={disabledMintButton}
                            onClick={onClickMint}
                        >
                            {/* button text , switch display by condition */}
                            {/*  {wordings?.mintButton} {wordings?.viewCollectionButton} {wordings?.connectWalletButton} */}
                            {wordings?.mintButton}
                            {/* {wordings?.connectWalletButton} */}
                        </Button>
                    </div>

                    <div className='z-10 mt-[-24px] w-full mobile:mt-[-16px] mobile:text-right tablet:text-right desktop:text-left'>
                        {isLoggedIn && (
                            <p className='typo-body3-reg z-10 text-colors-text-primary desktop:typo-body2-reg mobile:text-center'>
                                {!isEligible ? (
                                    <span className='mobile:hidden'>{`${wordings?.notEligible}`}</span>
                                ) : (
                                    isLimit && `${wordings?.remainingQuota}: ${mint?.remaining}/${mint?.limit}`
                                )}
                            </p>
                        )}
                    </div>
                </>
            )}

            {dropStatus === 'MINT_ENDED' && (
                <div className='z-10 flex flex-col gap-spacing-4xl'>
                    <div className='flex flex-col gap-spacing-md'>
                        <div className='typo-h4-med text-colors-text-primary mobile:typo-body2-med tablet:typo-body1-med'>
                            {wordings?.mintEnd}
                        </div>
                        <div className='typo-body2-reg text-colors-text-primary'>{wordings?.mintDurationEnded}</div>
                    </div>
                    <div className='mobile:hidden'>
                        <Button customHeight='h-[40px] shadow-[0_0_10px_0_rgba(16,24,40,0.04)]' onClick={onClickViewCollection}>
                            {/* button text , switch display by condition */}
                            {/*  {wordings?.mintButton} {wordings?.viewCollectionButton} {wordings?.connectWalletButton} */}
                            {wordings?.viewCollectionButton}
                            {/* {wordings?.connectWalletButton} */}
                        </Button>
                    </div>
                </div>
            )}

            {dropStatus === 'UPCOMING' && (
                <div className='z-10 flex flex-col'>
                    <div className='typo-h3-med text-colors-text-primary mobile:typo-body2-med tablet:typo-body1-med'>
                        {wordings?.mintStart}
                    </div>
                </div>
            )}

            {dropStatus === 'SOLD_OUT' && (
                <div className='z-10 flex flex-col gap-spacing-4xl'>
                    <div className='flex flex-col gap-spacing-md'>
                        <div className='typo-h4-med text-colors-text-primary mobile:typo-body2-med tablet:typo-body1-med'>
                            {wordings?.mintSoldOut}
                        </div>
                        <div className='typo-body2-reg text-colors-text-primary'>{wordings?.allItemMinted}</div>
                    </div>
                    <div className='mobile:hidden'>
                        <Button customHeight='h-[40px] shadow-[0_0_10px_0_rgba(16,24,40,0.04)]' onClick={onClickViewCollection}>
                            {/* button text , switch display by condition */}
                            {/*  {wordings?.mintButton} {wordings?.viewCollectionButton} {wordings?.connectWalletButton} */}
                            {wordings?.viewCollectionButton}
                            {/* {wordings?.connectWalletButton} */}
                        </Button>
                    </div>
                </div>
            )}

            <div className='absolute left-0 top-0 h-full w-full bg-[#1B1C1B]/56 opacity-80 backdrop-blur-[60.7px]'></div>
        </div>
    )
}

export default MintButtonStage

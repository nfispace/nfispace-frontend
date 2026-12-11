import Button from '../../atoms/Button/Button'
import InputNumber from '../../molecules/InputNumber/InputNumber'

export interface INFTDropFooterProps {
    wordings: {
        mint: string
        mintPrice: string
    }
    mint: { price: string; currency: string; amount: number; remaining: number }
    onChangeMintingAmount: (amount: number) => void
    disabledMintButton: boolean
    onClickMint: () => void
    maxMintAmount: number
}


const NFTDropFooter = (props: INFTDropFooterProps) => {
    const { wordings, onChangeMintingAmount, mint, disabledMintButton, onClickMint, maxMintAmount } = props

    return (
        <footer className='fixed bottom-0 left-0 z-30 flex h-[72px] w-full flex-row items-center justify-center bg-[#1B1C1B]/80 px-12 py-4 backdrop-blur-[32px] mobile:hidden'>
            <div className='relative flex w-full max-w-[1920px] flex-row justify-between'>
                <div className='group'>
                    {/* {formattedImages?.slice(0, 2).map((image, i) => {
                        return (
                            <Avatar
                                circle={false}
                                imageClassName='border-[#D4D5D2] border-2 border-solid !rounded-lg'
                                key={`mock-nft-drop-footer-image-${i}`}
                                quality={80}
                                radius='rounded-lg'
                                sectionClassName={`w-fit absolute bottom-[6px] ${
                                    i === 0 ? 'scale-[0.86956522]' : 'left-[16px] z-10'
                                }`}
                                size={92}
                                src={image}
                                type='IMAGE'
                            />
                        )
                    })} */}
                </div>
                <div className='flex flex-row items-center'>
                    <div className='mr-6 flex flex-row gap-2'>
                        <p className='typo-body2-reg text-colors-text-tertiary'>{wordings?.mintPrice}</p>
                        <p className='typo-body2-semi text-colors-text-primary'>{`${mint?.price} ${mint?.currency}`}</p>
                    </div>

                    <div className='mr-4'>
                        <InputNumber
                            defaultValue={mint?.amount}
                            heightClass='h-[40px] bg-transparent'
                            isUseDebounce={false}
                            maxValue={maxMintAmount}
                            minValue={1}
                            onChangeValue={(val) => {
                                onChangeMintingAmount(val)
                            }}
                            widthClass='min-w-[140px] max-h-[40px] tablet:max-w-[140px] tablet:min-w-[100px]'
                        />
                    </div>
                    <Button
                        customWidth='min-w-[180px] max-h-[40px]'
                        disabled={disabledMintButton}
                        onClick={onClickMint}
                        type='primary'
                    >
                        <p className='typo-body2-semi'>{wordings?.mint}</p>
                    </Button>
                </div>
            </div>
        </footer>
    )
}

export default NFTDropFooter

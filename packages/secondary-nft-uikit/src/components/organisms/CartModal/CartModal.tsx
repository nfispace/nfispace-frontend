import dynamic from 'next/dynamic'
import React, { useRef } from 'react'

import useClickOutside from '../../../hooks/useClickOutside'
import { CloseIcon } from '../../atoms/Icons/CloseIcon'
import { ICartsItemProps } from '../../molecules/CartItem'

const CartItem = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/CartItem/CartItem'), {
    ssr: false,
})
const Button = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/atoms/Button/Button'), { ssr: false })
const Carts = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/molecules/Carts/Carts'), { ssr: false })

export interface ICartProps {
    items: Array<ICartsItemProps>
    isInSufficient: boolean
    wordings: {
        clearAll: string
        insufficient: string
        myCart: string
        items: string
        totalPrice: string
        learnMore: string
        checkout: string
        noItemAddToCart: string
    }
    totalPrice: {
        total: number
        currency: string
        usd: string
    }
    onRemoveItem: ({
        contractAddress,
        tokenId,
        listingId,
    }: {
        contractAddress: string
        tokenId: string
        listingId: string
    }) => void
    onClearAllItems: () => void
    onCheckout: () => void
    handleClickOutside: () => void
    onOpenCartModal: () => void
    visible: boolean
    /** Optional node replacing the static total-price text (e.g. payment-token dropdown) */
    totalPriceSelector?: React.ReactNode
    dataTestID: {
        checkout: string
        clearAll: string
        closeCart: string
        cartNavbar: string
        itemContainer: string
        itemImage: string
        totalItem: string
        noItemAddToCart: string
    }
}

export const CartModal = (props: ICartProps) => {
    const {
        wordings,
        items,
        isInSufficient,
        onRemoveItem,
        onClearAllItems,
        onCheckout,
        totalPrice,
        onOpenCartModal,
        visible,
        handleClickOutside,
        dataTestID,
        totalPriceSelector,
    } = props

    const containerItemsRef = useRef<HTMLDivElement>(null)

    const closeModalWithResetScroll = () => {
        if (containerItemsRef.current) {
            containerItemsRef.current.scroll({
                top: 0,
                behavior: 'auto',
            })
            handleClickOutside()
        }
    }

    const cartModalRef = useClickOutside<HTMLDivElement>({ handler: closeModalWithResetScroll, isEnabled: visible })

    return (
        <div className={`flex items-center justify-center`} id='cart-modal-wrap' ref={cartModalRef}>
            <button
                className='w-fit cursor-pointer'
                data-testid={dataTestID.cartNavbar}
                id='cart-modal-btn-open'
                onClick={visible ? closeModalWithResetScroll : onOpenCartModal}
            >
                <Carts numberActive={Number(items?.length)} onClick={() => {}} />
            </button>
            <div
                className={`absolute right-0 top-0 flex flex-col items-start justify-start transition-all duration-300 ease-in-out mobile:top-0 mobile:h-[calc(100vh_-_80px)] tablet:right-12 tablet:top-[64px] desktop:right-12 desktop:top-[64px] ${
                    visible
                        ? `max-h-[calc(100vh-64px)] w-screen translate-y-0 opacity-100 mobile:min-h-screen tablet:h-auto tablet:w-[400px] desktop:h-auto desktop:w-[400px]`
                        : 'h-0 max-h-0 w-full translate-y-[100vh] overflow-hidden opacity-0 tablet:h-fit tablet:w-[400px] tablet:-translate-y-[20px] desktop:h-fit desktop:w-[400px] desktop:-translate-y-[20px]'
                } rounded-2xl bg-colors-background-tertiary`}
                data-testid='div-cart-modal'
                id='cart-modal-container'
            >
                <div className='flexx-col flex h-max w-full flex-wrap gap-spacing-md rounded-t-radius-2xl border-b border-colors-border-primary px-spacing-xl py-spacing-3xl'>
                    <div className='flex w-full items-center justify-between'>
                        <p className='typo-body1-semi text-colors-text-primary'>{wordings?.myCart}</p>

                        <button
                            className='cursor-pointer'
                            data-testid={dataTestID?.closeCart}
                            id='cart-modal-btn-close'
                            onClick={closeModalWithResetScroll}
                        >
                            <CloseIcon color='var(--colors-text-tertiary)' size={12} />
                        </button>
                    </div>
                    {items.length > 0 && (
                        <div className='flex w-full items-center justify-between'>
                            <p
                                className='typo-body3-reg flex gap-1 text-colors-text-secondary'
                                data-testid={dataTestID?.totalItem}
                            >
                                <span>{Number(items?.length)}</span>
                                <span>{wordings?.items}</span>
                            </p>
                            <button
                                className='typo-body3-reg cursor-pointer text-colors-text-secondary'
                                data-testid={dataTestID.clearAll}
                                id='cart-modal-btn-clear-all'
                                onClick={onClearAllItems}
                            >
                                {wordings?.clearAll}
                            </button>
                        </div>
                    )}
                </div>
                {/* Container Items */}
                <div
                    className={`flex h-[80vh] max-h-[80vh] w-full flex-col items-center px-spacing-md py-spacing-lg tablet:h-[448px] tablet:max-h-[448px] desktop:h-[448px] desktop:max-h-[448px] ${
                        items?.length > 0 ? 'justify-start' : 'justify-center'
                    } gap-spacing-md overflow-y-scroll`}
                    id='cart-modal-container-item'
                    ref={containerItemsRef}
                >
                    {items?.length > 0 ? (
                        items?.map((c, i) => (
                            <CartItem
                                href={`/nft/${c?.nftId}`}
                                key={`item-cart-${i}`}
                                {...c}
                                dataTestID={{
                                    container: dataTestID?.itemContainer,
                                    image: dataTestID?.itemImage,
                                }}
                                onRemoveItem={({ contractAddress, listingId, tokenId }) =>
                                    onRemoveItem?.({
                                        contractAddress,
                                        listingId,
                                        tokenId,
                                    })
                                }
                            />
                        ))
                    ) : (
                        <p
                            className='typo-body2-reg w-[260px] text-center text-colors-text-secondary'
                            data-testid={dataTestID?.noItemAddToCart}
                        >
                            {wordings?.noItemAddToCart}
                        </p>
                    )}
                </div>
                {/* Detail */}
                <div
                    className='flex w-full flex-col items-center justify-start gap-spacing-lg rounded-b-radius-2xl border-t border-colors-border-primary px-spacing-xl py-spacing-3xl'
                    id='cart-modal-container-checkout'
                >
                    <div className={`flex h-full w-full flex-col items-center justify-between gap-6`}>
                        <div className='flex w-full flex-col gap-2'>
                            <div className={`flex w-full items-center justify-between`}>
                                <p className='typo-body2-med text-colors-text-primary'>{wordings?.totalPrice}</p>
                                <div className='inline-flex items-center justify-start gap-2 text-right'>
                                    <div className='flex flex-col items-end justify-start'>
                                        {totalPriceSelector ?? (
                                            <p className='typo-body3-semi text-colors-text-primary'>{`${totalPrice?.total?.toLocaleString()} ${
                                                totalPrice?.currency || ''
                                            }`}</p>
                                        )}
                                        {totalPrice?.usd !== '0' && (
                                            <p className='typo-small-reg text-colors-text-secondary'>
                                                {`${totalPrice?.usd?.includes('<') ? '' : '≈'} ${totalPrice?.usd} USD`}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                            {isInSufficient && (
                                <p className='typo-body3-reg text-end text-colors-text-error'>{wordings?.insufficient}</p>
                            )}
                        </div>
                    </div>
                    <Button
                        buttonId='cart-modal-btn-checkout'
                        customHeight='h-[48px] mobile:p-4'
                        dataTestID={{ button: dataTestID.checkout }}
                        disabled={isInSufficient || items?.length < 1}
                        onClick={() => {
                            onCheckout()
                        }}
                        type='primary'
                    >
                        <p className='typo-body2-semi'>{wordings?.checkout}</p>
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default React.memo(CartModal)

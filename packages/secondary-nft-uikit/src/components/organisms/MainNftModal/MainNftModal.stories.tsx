import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import { ExternalLinkIcon } from '../../atoms/Icons/ExternalLinkIcon'
import { MainNftModal, IMainNftModalProps } from './MainNftModal'

export default {
    title: 'organisms/MainNftModal',
    component: MainNftModal,
    argTypes: {},
} as Meta

const Template: StoryFn<IMainNftModalProps> = (props) => {
    console.log('props', props)
    const [visibleCheckOut, setVisibleCheckOut] = useState(false)
    const [visibleCheckOutSuccess, setVisibleCheckOutSuccess] = useState(false)
    const [visibleReceived, setVisibleReceived] = useState(false)
    const [visibleListingSuccessful, setVisibleListingSuccessful] = useState(false)
    const [visibleCancelOffer, setVisibleCancelOffer] = useState(false)
    const [visibleCancelOfferSuccessful, setVisibleCancelOfferSuccessful] = useState(false)
    const [visibleAcceptOffer, setVisibleAcceptOffer] = useState(false)
    const [visibleAcceptOfferSuccessful, setVisibleAcceptOfferSuccessful] = useState(false)
    const [visibleTransferSuccessful, setVisibleTransferSuccessful] = useState(false)
    return (
        <>
            <div className='flex flex-wrap gap-4'>
                {props?.title === DefaultCheck.args?.title && (
                    <Button customWidth='w-fit' onClick={() => setVisibleCheckOut(true)} type='secondary'>
                        Checkout
                    </Button>
                )}
                {props?.title === CheckoutSuccessModal.args?.title && (
                    <Button customWidth='w-fit' onClick={() => setVisibleCheckOutSuccess(true)} type='primary'>
                        Checkout Success
                    </Button>
                )}
                {props?.title === ReceivedModal.args?.title && (
                    <Button customWidth='w-fit' onClick={() => setVisibleReceived(true)} type='tertiry'>
                        Received
                    </Button>
                )}
                {props?.title === ListingSuccessfulModal.args?.title && (
                    <Button customWidth='w-fit' onClick={() => setVisibleListingSuccessful(true)} type='tertiry'>
                        Listing Successful
                    </Button>
                )}
                {props?.title === CancelOffer.args?.title && (
                    <Button customWidth='w-fit' onClick={() => setVisibleCancelOffer(true)} type='secondary destructive'>
                        Cancel Offer
                    </Button>
                )}
                {props?.title === CancelOfferSuccessfulModal.args?.title && (
                    <Button
                        customWidth='w-fit'
                        onClick={() => setVisibleCancelOfferSuccessful(true)}
                        type='secondary destructive'
                    >
                        Cancel Offer Successful
                    </Button>
                )}
                {props?.title === AcceptOfferModal.args?.title && (
                    <Button customWidth='w-fit' onClick={() => setVisibleAcceptOffer(true)} type='secondary'>
                        Accept Offer
                    </Button>
                )}
                {props?.title === AcceptOfferSuccessfulModal.args?.title && (
                    <Button customWidth='w-fit' onClick={() => setVisibleAcceptOfferSuccessful(true)} type='primary'>
                        Accept Offer Successful
                    </Button>
                )}
                {props?.title === TransferSuccessfulModal.args?.title && (
                    <Button customWidth='w-fit' onClick={() => setVisibleTransferSuccessful(true)} type='tertiry'>
                        Transfer Successful
                    </Button>
                )}
            </div>
            {props?.title === DefaultCheck.args?.title && (
                <MainNftModal
                    {...(DefaultCheck.args as IMainNftModalProps)}
                    onClose={() => setVisibleCheckOut(false)}
                    titleCss='typo-body1-semi text-colors-text-primary'
                    visible={visibleCheckOut}
                />
            )}
            {props?.title === CheckoutSuccessModal.args?.title && (
                <MainNftModal
                    {...(CheckoutSuccessModal.args as IMainNftModalProps)}
                    onClose={() => setVisibleCheckOutSuccess(false)}
                    titleCss='typo-body1-semi text-colors-text-primary'
                    visible={visibleCheckOutSuccess}
                />
            )}
            {props?.title === ReceivedModal.args?.title && (
                <MainNftModal
                    {...(ReceivedModal.args as IMainNftModalProps)}
                    onClose={() => setVisibleReceived(false)}
                    titleCss='typo-body1-semi text-colors-text-primary'
                    visible={visibleReceived}
                />
            )}
            {props?.title === ListingSuccessfulModal.args?.title && (
                <MainNftModal
                    {...(ListingSuccessfulModal.args as IMainNftModalProps)}
                    onClose={() => setVisibleListingSuccessful(false)}
                    titleCss='typo-body1-semi text-colors-text-primary'
                    visible={visibleListingSuccessful}
                />
            )}
            {props?.title === CancelOffer.args?.title && (
                <MainNftModal
                    {...(CancelOffer.args as IMainNftModalProps)}
                    onClose={() => setVisibleCancelOffer(false)}
                    titleCss='typo-body1-semi text-colors-text-primary'
                    visible={visibleCancelOffer}
                />
            )}
            {props?.title === CancelOfferSuccessfulModal.args?.title && (
                <MainNftModal
                    {...(CancelOfferSuccessfulModal.args as IMainNftModalProps)}
                    onClose={() => setVisibleCancelOfferSuccessful(false)}
                    titleCss='typo-body1-semi text-colors-text-primary'
                    visible={visibleCancelOfferSuccessful}
                />
            )}
            {props?.title === AcceptOfferModal.args?.title && (
                <MainNftModal
                    {...(AcceptOfferModal.args as IMainNftModalProps)}
                    onClose={() => setVisibleAcceptOffer(false)}
                    titleCss='typo-body1-semi text-colors-text-primary'
                    visible={visibleAcceptOffer}
                />
            )}
            {props?.title === AcceptOfferSuccessfulModal.args?.title && (
                <MainNftModal
                    {...(AcceptOfferSuccessfulModal.args as IMainNftModalProps)}
                    onClose={() => setVisibleAcceptOfferSuccessful(false)}
                    titleCss='typo-body1-semi text-colors-text-primary'
                    visible={visibleAcceptOfferSuccessful}
                />
            )}
            {props?.title === TransferSuccessfulModal.args?.title && (
                <MainNftModal
                    {...(TransferSuccessfulModal.args as IMainNftModalProps)}
                    onClose={() => setVisibleTransferSuccessful(false)}
                    titleCss='typo-body1-semi text-colors-text-primary'
                    visible={visibleTransferSuccessful}
                />
            )}
        </>
    )
}

export const DefaultCheck = Template.bind({})
DefaultCheck.storyName = 'Checkout'
DefaultCheck.args = {
    title: 'Checkout',
    name: 'Dragon White',
    description: 'Draco friend',
    image: 'https://images.unsplash.com/photo-1645731504293-ad4d5da42a10?q=80&w=2960&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    firstGroupItems: [{ name: 'Quantity', value: '3' }],
    secondGroupItems: [{ name: 'Total payment', value: '6 WETH' }],

    isShowCloseButton: true,

    onClickPrimaryButton: () => {
        alert('onClickPrimaryButton')
    },

    wordings: {
        primaryButtonText: 'Buy now',
        secondaryButtonText: '',
    },
}

export const CheckoutSuccessModal = Template.bind({})
CheckoutSuccessModal.storyName = 'Checkout Successful'
CheckoutSuccessModal.args = {
    title: 'Checkout Successful',
    name: 'Redmonster toolargefor',
    description: 'Crypto Monster',
    image: 'https://images.unsplash.com/photo-1501432377862-3d0432b87a14?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    firstGroupItems: [
        {
            name: 'Transaction',
            value: (
                <a className='typo-body3-med flex gap-1 text-colors-text-brand' href='#' target='_blank'>
                    0x33Eg...12td <ExternalLinkIcon color='var(--colors-text-brand)' size={16} />
                </a>
            ),
        },
    ],
    secondGroupItems: [{ name: 'Total payment', value: '2 WETH' }],
    isShowCloseButton: false,

    onClickPrimaryButton: () => {
        alert('onClickPrimaryButton')
    },

    wordings: {
        primaryButtonText: 'View My NFT',
        secondaryButtonText: '',
    },
}

export const ReceivedModal = Template.bind({})
ReceivedModal.storyName = 'Received'
ReceivedModal.args = {
    title: 'You Received',
    name: 'Dragon White',
    description: 'Draco friend',
    image: 'https://images.unsplash.com/photo-1645731504293-ad4d5da42a10?q=80&w=2960&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    firstGroupItems: [
        {
            name: 'Transaction',
            value: (
                <a className='flex gap-1 text-colors-text-brand desktop:typo-body3-med' href='#' target='_blank'>
                    0x33Eg...12td <ExternalLinkIcon color='var(--colors-text-brand)' size={16} />
                </a>
            ),
        },
        { name: 'Quantity', value: '1' },
    ],
    isShowCloseButton: false,

    onClickPrimaryButton: () => {
        alert('onClickPrimaryButton')
    },

    onClickSecondaryButton: () => {
        alert('onClickSecondaryButton')
    },

    wordings: {
        primaryButtonText: 'View My NFT',
        secondaryButtonText: 'Close',
    },
}

export const ListingSuccessfulModal = Template.bind({})
ListingSuccessfulModal.storyName = 'Listing Successful'
ListingSuccessfulModal.args = {
    title: 'Listing Successful',
    name: 'XRB SPIRITUAL SSR',
    description: 'XRB SPIRITUAL COLLECTION',
    image: 'https://images.unsplash.com/photo-1620336655055-088d06e36bf0?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    firstGroupItems: [{ name: 'Quantity', value: '1' }],

    isShowCloseButton: false,

    onClickPrimaryButton: () => {
        alert('onClickPrimaryButton')
    },

    wordings: {
        primaryButtonText: 'Close',
        secondaryButtonText: '',
    },
}

export const CancelOffer = Template.bind({})
CancelOffer.storyName = 'Cancel Offer'
CancelOffer.args = {
    title: 'Cancel Offer',
    name: 'Yellow Monster',
    description: 'Crypto Monster',
    image: 'https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?q=80&w=2334&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    firstGroupItems: [{ name: 'Quantity', value: '5' }],
    secondGroupItems: [{ name: 'Offer price', value: '8 WETH' }],

    isShowCloseButton: true,

    onClickPrimaryButton: () => {
        alert('onClickPrimaryButton')
    },

    wordings: {
        primaryButtonText: 'Confirm',
        secondaryButtonText: '',
    },
}

export const CancelOfferSuccessfulModal = Template.bind({})
CancelOfferSuccessfulModal.storyName = 'Canceled Offer Successful'
CancelOfferSuccessfulModal.args = {
    title: 'Canceled Offer Successful',
    name: 'Yellow Monster',
    description: 'Crypto Monster',
    image: 'https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?q=80&w=2334&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    firstGroupItems: [{ name: 'Quantity', value: '5' }],

    isShowCloseButton: false,

    onClickPrimaryButton: () => {
        alert('onClickPrimaryButton')
    },

    wordings: {
        primaryButtonText: 'Close',
        secondaryButtonText: '',
    },
}

export const AcceptOfferModal = Template.bind({})
AcceptOfferModal.storyName = 'Accept Offer'
AcceptOfferModal.args = {
    title: 'Red Offer',
    name: 'Yellow Monster',
    description: 'Crypto Monster',
    image: 'https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?q=80&w=2334&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    firstGroupItems: [
        { name: 'Quantity', value: '5' },
        { name: 'Offer price', value: '4 WETH' },
        { name: 'Platform fee 10%', value: '0.4 WETH' },
        { name: 'Royalty fee 5%', value: '0.2 WETH' },
    ],

    secondGroupItems: [{ name: 'Total Earning', value: '3.4 WETH' }],

    isShowCloseButton: false,

    onClickPrimaryButton: () => {
        alert('onClickPrimaryButton')
    },

    wordings: {
        primaryButtonText: 'Accept Offer',
        secondaryButtonText: '',
    },
}

export const AcceptOfferSuccessfulModal = Template.bind({})
AcceptOfferSuccessfulModal.storyName = 'Accepted Offer Successful'
AcceptOfferSuccessfulModal.args = {
    title: 'Accepted Offer Successful',
    name: 'Red Monster',
    description: 'Cypto Monster',
    image: 'https://images.unsplash.com/photo-1635322966219-b75ed372eb01?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGFuaW1hdGlvbnxlbnwwfHwwfHx8MA%3D%3D',
    firstGroupItems: [
        {
            name: 'Transaction',
            value: (
                <a className='flex gap-1 text-colors-text-brand desktop:typo-body3-med' href='#' target='_blank'>
                    0x33Eg...12td <ExternalLinkIcon color='var(--colors-text-brand)' size={16} />
                </a>
            ),
        },
        { name: 'Quantity', value: '5' },
    ],
    secondGroupItems: [{ name: 'Total Earning', value: '3.4 WETH' }],

    isShowCloseButton: false,

    onClickPrimaryButton: () => {
        alert('onClickPrimaryButton')
    },

    wordings: {
        primaryButtonText: 'Close',
        secondaryButtonText: '',
    },
}

export const TransferSuccessfulModal = Template.bind({})
TransferSuccessfulModal.storyName = 'Transfer Successful'
TransferSuccessfulModal.args = {
    title: 'Transfer Successful',
    name: 'XRB SPIRITUAL SSR',
    description: 'XRB SPIRITUAL COLLECTION',
    image: 'https://images.unsplash.com/photo-1620336655055-088d06e36bf0?q=80&w=2787&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    firstGroupItems: [
        {
            name: 'Transaction',
            value: (
                <a className='flex gap-1 text-colors-text-brand desktop:typo-body3-med' href='#' target='_blank'>
                    0x33Eg...12td <ExternalLinkIcon color='var(--colors-text-brand)' size={16} />
                </a>
            ),
        },
        { name: 'From', value: '0x2f0...3663' },
        { name: 'To', value: '0x2f0...3223' },
        { name: 'Quantity', value: '1' },
    ],

    isShowCloseButton: false,

    onClickPrimaryButton: () => {
        alert('onClickPrimaryButton')
    },

    wordings: {
        primaryButtonText: 'Close',
        secondaryButtonText: '',
    },
}

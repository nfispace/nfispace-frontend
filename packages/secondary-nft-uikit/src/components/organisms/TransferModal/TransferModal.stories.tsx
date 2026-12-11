import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import { TransferModal, ITransferModalProps } from './TransferModal'

export default {
    title: 'organisms/TransferModal',
    component: TransferModal,
    argTypes: {},
} as Meta

const Template: StoryFn<ITransferModalProps> = (args) => {
    const [visible, setVisible] = useState(false)
    return (
        <div className='w-full'>
            <Button onClick={() => setVisible(!visible)} type='primary'>
                Open
            </Button>
            <TransferModal {...args} onClose={() => setVisible(false)} visible={visible} />
        </div>
    )
}
export const DefaultTransferModal = Template.bind({})
DefaultTransferModal.storyName = 'Transfer NFT Modal'
DefaultTransferModal.args = {
    visible: false,
    nftDetail: {
        src: 'https://placehold.co/400x400.png',
        srcType: 'IMAGE',
        name: 'Sample item #1',
        collectionName: 'Sample collection',
        isVerify: true,
        ownedTotal: 3,
        nftType: 'kap1155',
    },
    haveQuantity: true,
    regExp: /^[0-9]{0,7}([.][0-9]{0,2})?$/,
    walletAddressCurrentUser: '0x0000000000000000000000000000000000000001',
    onSubmit: (toContract, qty) => {
        console.log('transfer', { toContract, qty })
    },
    wordings: {
        title: 'Transfer NFT',
        transferTo: 'Transfer To',
        walletPlaceholder: 'e.g. 0x0000...0000',
        cancelButton: 'Cancel',
        submitButton: 'Transfer',
        quantity: 'Quantity',
        available: 'Available',
    },
}

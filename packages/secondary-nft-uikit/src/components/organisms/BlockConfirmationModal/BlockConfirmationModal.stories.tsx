import type { Meta, StoryFn } from '@storybook/react'
import { useEffect, useState } from 'react'

import Button from '../../atoms/Button/Button'
import { BlockConfirmationModal, IBlockConfirmationModalProps } from './BlockConfirmationModal'

export default {
    title: 'organisms/BlockConfirmationModal',
    component: BlockConfirmationModal,
    argTypes: {},
} as Meta

const Template: StoryFn<IBlockConfirmationModalProps> = (args) => {
    const [visible, setVisible] = useState(false)
    const [blockNumber, setBlockNumber] = useState(0)
    useEffect(() => {
        let progressInterval = setInterval(() => {
            if (blockNumber >= 6) {
                clearInterval(progressInterval)
            } else {
                setBlockNumber((i) => i + 1)
            }
        }, 2000)

        return () => {
            if (progressInterval) {
                clearInterval(progressInterval)
            }
        }
    }, [blockNumber])

    return (
        <>
            <Button onClick={() => setVisible(true)} type='secondary'>
                Click to open BCM
            </Button>
            <BlockConfirmationModal {...args} currentBlock={blockNumber} onClose={() => setVisible(false)} visible={visible} />
        </>
    )
}

export const DefaultBlockConfirmationModal = Template.bind({})
DefaultBlockConfirmationModal.storyName = 'BlockConfirmationModal'
DefaultBlockConfirmationModal.args = {
    currentBlock: 0,
    totalBlock: 6,
    isShowCloseButton: false,
    wordings: {
        title: 'Block Confirmation',
        description: 'Please wait ...',
    },
}

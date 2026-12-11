import type { Meta, StoryFn } from '@storybook/react'
import { useState } from 'react'

import Button from '../../atoms/Button/Button'
import Drawer, { IDrawerProps } from './Drawer'

export default {
    title: 'molecules/Drawer',
    component: Drawer,
    argTypes: {},
} as Meta

const Template: StoryFn<IDrawerProps> = (args) => {
    const [visible, setVisible] = useState(false)
    return (
        <>
            <Button onClick={() => setVisible(true)} type='secondary'>
                Click to open modal
            </Button>
            <Drawer {...args} onClose={() => setVisible(false)} visible={visible} />
        </>
    )
}

export const DefaultButton = Template.bind({})
DefaultButton.storyName = 'Main Drawer'
DefaultButton.args = {
    visible: false,
    onClose: () => {
        alert('onClose')
    },
    isShowCloseButton: true,
    isShowBorderTitle: false,
    title: 'Main Drawer',
    children: (
        <div className='mt-6 flex flex-col items-center gap-2'>
            <div
                className='flex h-full w-full items-center bg-colors-background-tertiary text-gray-500'
                id='toast-success'
                role='alert'
            >
                <div className='inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-500'>
                    <svg
                        aria-hidden='true'
                        className='h-5 w-5'
                        fill='currentColor'
                        viewBox='0 0 20 20'
                        xmlns='http://www.w3.org/2000/svg'
                    >
                        <path d='M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5Zm3.707 8.207-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414L9 10.586l3.293-3.293a1 1 0 0 1 1.414 1.414Z' />
                    </svg>
                    <span className='sr-only'>Check icon</span>
                </div>
                <div className='ms-3 text-sm font-normal'>Item moved successfully.</div>
            </div>
        </div>
    ),
}

import type { Meta, StoryFn } from '@storybook/react'

import { ShareIcon } from '../../atoms/Icons/ShareIcon/ShareIcon'
import type { IEllipsisButtonMobileProps } from './EllipsisButtonMobile'
import EllipsisButtonMobile from './EllipsisButtonMobile'

export default {
    title: 'molecules/EllipsisButtonMobile',
    component: EllipsisButtonMobile,
    argTypes: {},
} as Meta

const Template: StoryFn<IEllipsisButtonMobileProps> = (args) => <EllipsisButtonMobile {...args} />

export const DefaultButton = Template.bind({})
DefaultButton.storyName = 'Default'
DefaultButton.args = {
    listItem: {
        width: 'w-[180px]',
        height: 'h-[38px]',
        icon: <ShareIcon color='var(--colors-foreground-secondary)' size={16} />,
        onClick: () => {
            alert('Share!')
        },
        wordings: {
            label: 'Share',
        },
    },
}

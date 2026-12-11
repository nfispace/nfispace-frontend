import type { Meta, StoryFn } from '@storybook/react'

import type { IUserMenuProps } from './UserMenu'
import UserMenu from './UserMenu'
export default {
    title: 'organisms/UserMenu',
    component: UserMenu,
    argTypes: {},
} as Meta

const Template: StoryFn<IUserMenuProps> = (args) => <UserMenu {...args} />

export const DefaultUserMenu = Template.bind({})
DefaultUserMenu.storyName = 'Default User menu'
DefaultUserMenu.args = {
    onClickMyNFT: () => {},
    onCopy: () => {},
    onDisconnect: () => {},
    walletAddress: '0x0000000000000000000000000000000000000000',
    width: 'w-[210px]',
    wordings: {
        copy: 'Copy',
        disconnect: 'Disconnect',
        myNft: 'My NFT',
    },
}

export const CustomChildrenUserMenu = Template.bind({})
CustomChildrenUserMenu.storyName = 'Custom children User menu'
CustomChildrenUserMenu.args = {
    onClickMyNFT: () => {},
    onCopy: () => {},
    onDisconnect: () => {},
    width: 'w-[210px]',
    walletAddress: '0x0000000000000000000000000000000000000000',
    children: <div>Sample custom content</div>,
    wordings: {
        copy: 'Copy',
        disconnect: 'Disconnect',
        myNft: 'My NFT',
    },
}

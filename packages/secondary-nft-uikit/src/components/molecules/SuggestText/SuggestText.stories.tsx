import type { Meta, StoryFn } from '@storybook/react'

import type { ISuggestTextProps } from './SuggestText'
import SuggestText, { ISuggestType } from './SuggestText'

export default {
    title: 'molecules/SuggestText',
    component: SuggestText,
    argTypes: {},
} as Meta

const Template: StoryFn<ISuggestTextProps> = (args) => <SuggestText {...args} />

export const DefaultSuggestText = Template.bind({})
DefaultSuggestText.storyName = 'Default'
DefaultSuggestText.args = {
    listText: [
        'Items sent to wrong address cannot be recovered.',
        'If you transfer NFTs to a wallet that does not support this collection, they may not be displayed there.',
    ],
    type: ISuggestType.Success,
}

export const DefaultSuggestTextWarning = Template.bind({})
DefaultSuggestTextWarning.storyName = 'Warning'
DefaultSuggestTextWarning.args = {
    listText: [
        'Items sent to wrong address cannot be recovered.',
        'If you transfer NFTs to a wallet that does not support this collection, they may not be displayed there.',
    ],
    type: ISuggestType.Warning,
}

export const DefaultSuggestTextError = Template.bind({})
DefaultSuggestTextError.storyName = 'Error'
DefaultSuggestTextError.args = {
    listText: [
        'Items sent to wrong address cannot be recovered.',
        'If you transfer NFTs to a wallet that does not support this collection, they may not be displayed there.',
    ],
    type: ISuggestType.Error,
}

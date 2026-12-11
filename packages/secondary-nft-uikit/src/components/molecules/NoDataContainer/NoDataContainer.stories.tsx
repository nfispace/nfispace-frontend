import type { Meta, StoryFn } from '@storybook/react'

import type { INoDataContainerProps } from './NoDataContainer'
import NoDataContainer from './NoDataContainer'

export default {
    title: 'molecules/NoDataContainer',
    component: NoDataContainer,
    argTypes: {},
} as Meta

const Template: StoryFn<INoDataContainerProps> = (args) => {
    return (
        <div className='flex aspect-video h-full w-full items-center justify-center bg-colors-background-primary'>
            <NoDataContainer {...args} />
        </div>
    )
}

export const DefaultNoDataContainer = Template.bind({})
DefaultNoDataContainer.storyName = 'No Data Container'
DefaultNoDataContainer.args = {
    wordings: {
        noData: 'No offer yet',
    },
}

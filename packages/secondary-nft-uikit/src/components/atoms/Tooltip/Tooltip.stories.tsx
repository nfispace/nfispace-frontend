import type { Meta, StoryFn } from '@storybook/react'

import type { ITooltipProps } from './Tooltip'
import Tooltip, { ITooltipPosition } from './Tooltip'

export default {
    title: 'atoms/Tooltip',
    component: Tooltip,
    argTypes: {
        type: {
            options: ['success', 'warning', 'delete'],
            control: { type: 'select' },
        },
    },
} as Meta

const Template: StoryFn<ITooltipProps> = (args) => {
    return (
        <div className='flex h-[200px] w-full items-center justify-center'>
            <Tooltip {...args} />
        </div>
    )
}

export const DefaultTooltip = Template.bind({})
DefaultTooltip.storyName = 'Default'
DefaultTooltip.args = {
    content: 'Default Tooltip',
    children: <p>Hover Me</p>,
}

export const TopTooltip = Template.bind({})
TopTooltip.storyName = 'Top Tooltip'
TopTooltip.args = {
    content: 'Top Tooltip',
    children: <p>Hover Me</p>,
    position: ITooltipPosition.TOP,
}

export const BottomTooltip = Template.bind({})
BottomTooltip.storyName = 'Bottom'
BottomTooltip.args = {
    content: 'Bottom Tooltip',
    children: <p>Hover Me</p>,
    position: ITooltipPosition.BOTTOM,
}

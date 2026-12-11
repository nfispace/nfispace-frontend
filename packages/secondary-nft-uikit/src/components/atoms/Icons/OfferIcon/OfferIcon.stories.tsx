import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { OfferIcon } from './OfferIcon'

export default {
    title: 'atoms/Icon/OfferIcon',
    component: OfferIcon,
} as Meta

const Template: StoryFn<IconProps> = (args: IconProps) => <OfferIcon {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Minus Icon'
DefaultIcon.args = {
    color: '#646464',
    size: 24,
}

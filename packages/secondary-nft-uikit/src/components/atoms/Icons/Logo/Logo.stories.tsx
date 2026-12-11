import type { Meta, StoryFn } from '@storybook/react'

import { IconProps } from '../types/Icon.interface'
import { Logo } from './Logo'

export default {
    title: 'atoms/Icon/Logo',
    component: Logo,
} as Meta

type LogoProps = IconProps & { className: string }

const Template: StoryFn<LogoProps> = (args) => <Logo {...args} />

export const DefaultIcon = Template.bind({})
DefaultIcon.storyName = 'Light Icon'
DefaultIcon.args = {
    size: 24,
    className: '',
}

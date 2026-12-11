import type { Meta, StoryFn } from '@storybook/react'

import { IPagination, Pagination } from './Pagination'

export default {
    title: 'molecules/Pagination',
    component: Pagination,
} as Meta

const Template: StoryFn<IPagination> = (args: IPagination) => <Pagination {...args} />

export const DefaultPagination = Template.bind({})
DefaultPagination.storyName = 'Default'
DefaultPagination.args = {
    onPageChange: (page: number) => {
        console.log('page ', page)
    },
    totalItems: 122,
    pageSize: 10,
}

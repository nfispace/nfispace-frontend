import type { Meta, StoryFn } from '@storybook/react'

import type { IMainTableProps } from './MainTable'
import { MainTable } from './MainTable'

export default {
    title: 'organisms/MainTable',
    component: MainTable,
    argTypes: {},
} as Meta

const Template: StoryFn<IMainTableProps> = (args) => <MainTable {...args} />

export const DefaultMainTable = Template.bind({})
DefaultMainTable.storyName = 'Default'
DefaultMainTable.args = {
    centerPagination: true,
    data: [
        { number: <div>1</div>, collection: <div>name col</div>, floor_price: <div>0.1 eth</div>, volumn: <div>1 eth</div> },
        { number: <div>2</div>, collection: <div>name col</div>, floor_price: <div>0.1 eth</div>, volumn: <div>1 eth</div> },
        { number: <div>3</div>, collection: <div>name col</div>, floor_price: <div>0.1 eth</div>, volumn: <div>1 eth</div> },
    ],
    header: [
        { label: 'No.', key: 'number' },
        { label: 'Collection', key: 'collection' },
        { label: 'Floor price', key: 'floor_price' },
        { label: 'Volumn', key: 'volumn' },
    ],
    itemPerPage: 5,
    loading: false,
    containerClassName: 'bg-colors-background-primary',
    numberRow: 5,
    skeletonClassName: 'flex flex-row gap-6 p-4',
    skeletonRowClassName: 'flex gap-spacing-3xl p-spacing-xl',
    totalData: 10,
}

export const LoadingMainTable = Template.bind({})
LoadingMainTable.storyName = 'Loading'
LoadingMainTable.args = {
    centerPagination: true,
    data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    header: [
        { label: 'column 1', key: 'column 1' },
        { label: 'column 2', key: 'column 2' },
        { label: 'column 3', key: 'column 3' },
        { label: 'column 4', key: 'column 4' },
    ],
    itemPerPage: 5,
    loading: true,
    numberRow: 5,
    skeletonClassName: 'flex flex-row gap-6 p-4',
    skeletonRowClassName: 'flex gap-spacing-3xl p-spacing-xl',
    totalData: 10,
}

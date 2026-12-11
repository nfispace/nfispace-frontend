import type { Meta, StoryFn } from '@storybook/react'

import type { ITrendingTableProps } from './TrendingTable'
import { TrendingTable } from './TrendingTable'

export default {
    title: 'organisms/TrendingTable',
    component: TrendingTable,
    argTypes: {},
} as Meta

const Template: StoryFn<ITrendingTableProps> = (args) => <TrendingTable {...args} />
export const DefaultTrendingTable = Template.bind({})
DefaultTrendingTable.storyName = 'TrendingTable'
DefaultTrendingTable.args = {
    wordings: {
        title: 'Trending',
        buttonLabel: 'View All',
        noData: 'No data',
    },
    loading: false,
    filter: [
        { name: '1 Day', key: '1' },
        { name: '7 Days', key: '7' },
        { name: '14 Days', key: '14' },
        { name: '30 Days', key: '30' },
    ],
    data: [
        {
            address: '0x0000000000000000000000000000000000000001',
            image: 'https://placehold.co/80x80.png',
            name: 'Sample collection 1',
            is_official: true,
            floor_price: { price: 0.01, currency: 'WETH' },
            volume: { price: 1, currency: 'WETH' },
        },
        {
            address: '0x0000000000000000000000000000000000000002',
            image: 'https://placehold.co/80x80.png',
            name: 'Sample collection 2',
            is_official: false,
            floor_price: { price: 0.1, currency: 'WETH' },
            volume: { price: 10, currency: 'WETH' },
        },
        {
            address: '0x0000000000000000000000000000000000000003',
            image: 'https://placehold.co/80x80.png',
            name: 'Sample collection 3',
            is_official: true,
            floor_price: { price: 1, currency: 'WETH' },
            volume: { price: 100, currency: 'WETH' },
        },
        {
            address: '0x0000000000000000000000000000000000000004',
            image: 'https://placehold.co/80x80.png',
            name: 'Sample collection 4',
            is_official: false,
            floor_price: { price: 10, currency: 'WETH' },
            volume: { price: 1000, currency: 'WETH' },
        },
        {
            address: '0x0000000000000000000000000000000000000005',
            image: 'https://placehold.co/80x80.png',
            name: 'Sample collection 5',
            is_official: true,
            floor_price: { price: 100, currency: 'WETH' },
            volume: { price: 10000, currency: 'WETH' },
        },
    ],
    header: [
        { label: 'No.', key: 'number' },
        { label: '#', key: 'sharp' },
        { label: 'Collection', key: 'collectionName' },
        { label: 'Floor price', key: 'floorPrice' },
        { label: 'Volume', key: 'volumn' },
    ],
    onChangeFilter: (key) => {
        console.log('filter', key)
    },
}

import { useState } from 'react'
import { useSelector } from 'react-redux'

import { getSignerAndDetectNetwork } from '@helpers/web3-helper'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { env } from '@lib/env'

export interface IBuyProps {
    signature: string
    buyMessage: {
        owner: string
        // on contract type(uint256)
        nftType: string
        nftTokenAddress: string
        // on contract type(uint256)
        nftTokenId: string
        // on contract type(uint256)
        amount: string
        kap20TokenAddress: string
        // on contract type(uint256)
        price: string
        // on contract type(uint256)
        startTime: string
        // on contract type(uint256)
        endTime: string
    }
    buyAmount?: string
    isV2?: boolean
}

const _abi = [
    {
        inputs: [
            {
                components: [
                    {
                        internalType: 'address',
                        name: 'owner',
                        type: 'address'
                    },
                    {
                        internalType: 'uint256',
                        name: 'nftType',
                        type: 'uint256'
                    },
                    {
                        internalType: 'address',
                        name: 'nftTokenAddress',
                        type: 'address'
                    },
                    {
                        internalType: 'uint256',
                        name: 'nftTokenId',
                        type: 'uint256'
                    },
                    {
                        internalType: 'uint256',
                        name: 'amount',
                        type: 'uint256'
                    },
                    {
                        internalType: 'address',
                        name: 'kap20TokenAddress',
                        type: 'address'
                    },
                    {
                        internalType: 'uint256',
                        name: 'price',
                        type: 'uint256'
                    },
                    {
                        internalType: 'uint256',
                        name: 'startTime',
                        type: 'uint256'
                    },
                    {
                        internalType: 'uint256',
                        name: 'endTime',
                        type: 'uint256'
                    }
                ],
                internalType: 'struct INftSecondaryMarket.ListTradeMessage',
                name: '_listTradeMessage',
                type: 'tuple'
            },
            {
                internalType: 'bytes',
                name: '_signature',
                type: 'bytes'
            },
            {
                internalType: 'uint256',
                name: '_buyAmount',
                type: 'uint256'
            }
        ],
        name: 'trade1155',
        outputs: [] as any[],
        stateMutability: 'nonpayable',
        type: 'function'
    },
    {
        inputs: [
            {
                components: [
                    {
                        internalType: 'address',
                        name: 'owner',
                        type: 'address'
                    },
                    {
                        internalType: 'uint256',
                        name: 'nftType',
                        type: 'uint256'
                    },
                    {
                        internalType: 'address',
                        name: 'nftTokenAddress',
                        type: 'address'
                    },
                    {
                        internalType: 'uint256',
                        name: 'nftTokenId',
                        type: 'uint256'
                    },
                    {
                        internalType: 'uint256',
                        name: 'amount',
                        type: 'uint256'
                    },
                    {
                        internalType: 'address',
                        name: 'kap20TokenAddress',
                        type: 'address'
                    },
                    {
                        internalType: 'uint256',
                        name: 'price',
                        type: 'uint256'
                    },
                    {
                        internalType: 'uint256',
                        name: 'startTime',
                        type: 'uint256'
                    },
                    {
                        internalType: 'uint256',
                        name: 'endTime',
                        type: 'uint256'
                    }
                ],
                internalType: 'struct INftSecondaryMarket.ListTradeMessage',
                name: '_listTradeMessage',
                type: 'tuple'
            },
            {
                internalType: 'bytes',
                name: '_signature',
                type: 'bytes'
            }
        ],
        name: 'trade721',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function'
    }
]

// _abiV2 targets the SpaceportV2 contract. Same ListTradeMessage shape and
// function names (trade721/trade1155) as V1's _abi -- only the contract
// address (and internalType struct name) differs.
const _abiV2 = [
    {
        inputs: [
            {
                components: [
                    { internalType: 'address', name: 'owner', type: 'address' },
                    { internalType: 'uint256', name: 'nftType', type: 'uint256' },
                    { internalType: 'address', name: 'nftTokenAddress', type: 'address' },
                    { internalType: 'uint256', name: 'nftTokenId', type: 'uint256' },
                    { internalType: 'uint256', name: 'amount', type: 'uint256' },
                    { internalType: 'address', name: 'kap20TokenAddress', type: 'address' },
                    { internalType: 'uint256', name: 'price', type: 'uint256' },
                    { internalType: 'uint256', name: 'startTime', type: 'uint256' },
                    { internalType: 'uint256', name: 'endTime', type: 'uint256' }
                ],
                internalType: 'struct ISpaceport.ListTradeMessage',
                name: '_listTradeMessage',
                type: 'tuple'
            },
            { internalType: 'bytes', name: '_signature', type: 'bytes' },
            { internalType: 'uint256', name: '_buyAmount', type: 'uint256' }
        ],
        name: 'trade1155',
        outputs: [] as any[],
        stateMutability: 'nonpayable',
        type: 'function'
    },
    {
        inputs: [
            {
                components: [
                    { internalType: 'address', name: 'owner', type: 'address' },
                    { internalType: 'uint256', name: 'nftType', type: 'uint256' },
                    { internalType: 'address', name: 'nftTokenAddress', type: 'address' },
                    { internalType: 'uint256', name: 'nftTokenId', type: 'uint256' },
                    { internalType: 'uint256', name: 'amount', type: 'uint256' },
                    { internalType: 'address', name: 'kap20TokenAddress', type: 'address' },
                    { internalType: 'uint256', name: 'price', type: 'uint256' },
                    { internalType: 'uint256', name: 'startTime', type: 'uint256' },
                    { internalType: 'uint256', name: 'endTime', type: 'uint256' }
                ],
                internalType: 'struct ISpaceport.ListTradeMessage',
                name: '_listTradeMessage',
                type: 'tuple'
            },
            { internalType: 'bytes', name: '_signature', type: 'bytes' }
        ],
        name: 'trade721',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function'
    }
]

export const useBuyContract = () => {
    const { loginType } = useSelector(appSelectorAuthenicationData)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState(undefined)
    const [error, setError] = useState(undefined)

    const onRequest = async ({ buyMessage, signature, buyAmount, isV2 }: IBuyProps) => {
        setLoading(true)
        try {
            const { Contract } = await import('ethers')
            const signer = await getSignerAndDetectNetwork(loginType)

            // Note : get write contract from abi
            const contractAddress = isV2
                ? env.NFT_SECONDARY_MARKET_V2_CONTRACT
                : env.NFT_SECONDARY_MARKET_CONTRACT
            const contract = new Contract(contractAddress, isV2 ? _abiV2 : _abi, signer)

            // Note : call function
            // Note : nftType = 0 is 721 , nftType = 1 is 1155
            let res = undefined
            if (+buyMessage?.nftType === 0) {
                res = await contract.trade721(buyMessage, signature)
                await res.wait()
            } else if (+buyMessage?.nftType === 1) {
                res = await contract.trade1155(buyMessage, signature, buyAmount)
                await res.wait()
            }

            setData(res)
            setLoading(false)
            return res
        } catch (error) {
            setError(error)
            setLoading(false)
            throw error
        }
    }

    return { data, loading, onRequest, error }
}

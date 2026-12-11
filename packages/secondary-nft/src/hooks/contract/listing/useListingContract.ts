import { useState } from 'react'
import { useSelector } from 'react-redux'

import { getSignerAndDetectNetwork } from '@helpers/web3-helper'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { env } from '@lib/env'

export interface ICancelListProps {
    signature: string
    listTradeMessage: {
        owner: string
        nftType: string
        nftTokenAddress: string
        nftTokenId: string
        amount: string
        kap20TokenAddress: string
        price: string
        startTime: string
        endTime: string
    }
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
            }
        ],
        name: 'cancelList',
        outputs: [] as any[],
        stateMutability: 'nonpayable',
        type: 'function'
    }
]

// _abiV2 targets the SpaceportV2 contract. Same ListTradeMessage shape and
// function name (cancelList) as V1's _abi -- only the contract address
// (and internalType struct name) differs.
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
            { internalType: 'bytes', name: '_signature', type: 'bytes' }
        ],
        name: 'cancelList',
        outputs: [] as any[],
        stateMutability: 'nonpayable',
        type: 'function'
    }
]

export const useCancelListContract = () => {
    const { loginType } = useSelector(appSelectorAuthenicationData)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState(undefined)
    const [error, setError] = useState(undefined)

    const onRequest = async ({ listTradeMessage, signature, isV2 }: ICancelListProps) => {
        setLoading(true)
        try {
            const { Contract } = await import('ethers')

            const signer = await getSignerAndDetectNetwork(loginType)
            // Note : get write contract from abi
            const contractAddress = isV2
                ? env.NFT_SECONDARY_MARKET_V2_CONTRACT
                : env.NFT_SECONDARY_MARKET_CONTRACT
            const contract = new Contract(contractAddress, isV2 ? _abiV2 : _abi, signer)
            // Note : call contract ABI cancelList (metamask only)
            const cancelListResponse = await contract.cancelList(listTradeMessage, signature)

            setData(cancelListResponse)
            setLoading(false)
            return cancelListResponse
        } catch (error) {
            setError(error)
            setLoading(false)
            return error
        }
    }

    return { data, loading, onRequest, error }
}

import { useState } from 'react'
import { useSelector } from 'react-redux'

import { getSignerAndDetectNetwork } from '@helpers/web3-helper'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'

const _abi = [
    {
        inputs: [
            {
                internalType: 'address',
                name: 'owner',
                type: 'address'
            },
            {
                internalType: 'address',
                name: 'operator',
                type: 'address'
            }
        ],
        name: 'isApprovedForAll',
        outputs: [
            {
                internalType: 'bool',
                name: '',
                type: 'bool'
            }
        ],
        stateMutability: 'view',
        type: 'function'
    },
    {
        inputs: [
            {
                internalType: 'address',
                name: 'operator',
                type: 'address'
            },
            {
                internalType: 'bool',
                name: 'approved',
                type: 'bool'
            }
        ],
        name: 'setApprovalForAll',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function'
    }
]

interface IGetIsApprovedForAll {
    /** nft contract address */
    contractAddress: string
    /** wallet address */
    owner: string
    /** fix value , transferRouter */
    operator: string
}
export const useGetIsApprovedForAllContract = () => {
    const { loginType } = useSelector(appSelectorAuthenicationData)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState<boolean>(undefined)
    const [error, setError] = useState(undefined)

    const onRequest = async ({ contractAddress, owner, operator }: IGetIsApprovedForAll): Promise<unknown | boolean> => {
        setLoading(true)
        try {
            const { Contract } = await import('ethers')
            const signer = await getSignerAndDetectNetwork(loginType)

            // Note : get write contract from abi

            const contract = new Contract(contractAddress, _abi, signer)

            // Note : call function
            const result = await contract.isApprovedForAll(owner, operator)

            setData(result)
            setLoading(false)

            return result
        } catch (error: unknown) {
            setError(error)
            setLoading(false)
            throw error
        }
    }

    return { data, loading, onRequest, error }
}

interface ISetApprovalForAll {
    /** nft contract address */
    contractAddress: string
    /** transfer router */
    operator: string
    /** true */
    approved: boolean
}
export const useSetApprovalForAllContract = () => {
    const { loginType } = useSelector(appSelectorAuthenicationData)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState(undefined)
    const [error, setError] = useState(undefined)

    const onRequest = async ({ contractAddress, operator, approved }: ISetApprovalForAll): Promise<unknown> => {
        setLoading(true)
        try {
            const { Contract } = await import('ethers')
            const signer = await getSignerAndDetectNetwork(loginType)

            // Note : get write contract from abi
            const contract = new Contract(contractAddress, _abi, signer)

            // Note : call function
            const result = await contract.setApprovalForAll(operator, approved)
            await result.wait()

            setData(result)
            setLoading(false)

            return result
        } catch (error: unknown) {
            setError(error)
            setLoading(false)
            throw error
        }
    }

    return { data, loading, onRequest, error }
}

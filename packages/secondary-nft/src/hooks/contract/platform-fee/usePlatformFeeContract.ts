import { useState } from 'react'

import { getRpcProvider } from '@utils/getRpcProvider'
import { env } from '@lib/env'

const _abi = [
    {
        inputs: [
            {
                internalType: 'address',
                name: '_tokenAddress',
                type: 'address'
            }
        ],
        name: 'getFeePercentByTokenAddress',
        outputs: [
            {
                internalType: 'uint256',
                name: '',
                type: 'uint256'
            }
        ],
        stateMutability: 'view',
        type: 'function'
    }
]

interface IGetfeePercentByTokenAddress {
    address: string
}
export const useGetfeePercentByTokenAddressContract = () => {
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState<number>(undefined)
    const [error, setError] = useState(undefined)

    const onRequest = async ({ address }: IGetfeePercentByTokenAddress): Promise<unknown | number> => {
        setLoading(true)
        try {
            const { provider } = await getRpcProvider()

            // Note : get write contract from abi
            const { Contract } = await import('ethers')
            const contract = new Contract(env.NFT_PLATFORM_FEE, _abi, provider)

            // Note : call function
            const result = await contract.getFeePercentByTokenAddress(address)

            const percentPlatformFee = +result / 100
            setData(percentPlatformFee)
            setLoading(false)

            return percentPlatformFee
        } catch (error: unknown) {
            setError(error)
            setLoading(false)
            return error
        }
    }

    return { data, loading, onRequest, error }
}

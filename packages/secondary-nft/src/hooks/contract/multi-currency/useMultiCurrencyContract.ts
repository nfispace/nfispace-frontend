import { useState } from 'react'
import { useSelector } from 'react-redux'

import { getSignerAndDetectNetwork } from '@helpers/web3-helper'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { getRpcProvider } from '@utils/getRpcProvider'

interface ITokenBalanceProps {
    walletAddress: string
    tokenAddress: string
}

const _abi = [
    {
        type: 'function',
        stateMutability: 'view',
        outputs: [
            {
                type: 'uint256',
                name: '',
                internalType: 'uint256'
            }
        ],
        name: 'balanceOf',
        inputs: [
            {
                type: 'address',
                name: '_addr',
                internalType: 'address'
            }
        ]
    },
    {
        inputs: [
            {
                internalType: 'address',
                name: '_owner',
                type: 'address'
            },
            {
                internalType: 'address',
                name: '_spender',
                type: 'address'
            }
        ],
        name: 'allowance',
        outputs: [
            {
                internalType: 'uint256',
                name: '',
                type: 'uint256'
            }
        ],
        stateMutability: 'view',
        type: 'function'
    },
    {
        inputs: [
            {
                internalType: 'address',
                name: '_spender',
                type: 'address'
            },
            {
                internalType: 'uint256',
                name: '_value',
                type: 'uint256'
            }
        ],
        name: 'approve',
        outputs: [
            {
                internalType: 'bool',
                name: '',
                type: 'bool'
            }
        ],
        stateMutability: 'nonpayable',
        type: 'function'
    }
]

export const useMultiCurrencyContract = () => {
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState<number>(undefined)
    const [error, setError] = useState(undefined)

    const onRequest = async ({ walletAddress, tokenAddress }: ITokenBalanceProps): Promise<unknown | number> => {
        setLoading(true)
        try {
            const { provider } = await getRpcProvider()

            // Note : get write contract from abi
            const {
                Contract,
                utils: { formatEther }
            } = await import('ethers')
            const contract = new Contract(tokenAddress, _abi, provider)

            // Note : call function
            const rawBalance = await contract.balanceOf(walletAddress)

            const result = +formatEther(rawBalance)

            setData(result)
            setLoading(false)

            return result
        } catch (error: unknown) {
            setError(error)
            setLoading(false)
            return error
        }
    }

    return { data, loading, onRequest, error }
}

interface IGetMultiCurrencyAllowanceContractProps {
    owner: string
    spender: string
    tokenAddress: string
}

export const useGetMultiCurrencyAllowanceContract = () => {
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState<number>(undefined)
    const [error, setError] = useState(undefined)

    const onRequest = async ({
        owner,
        spender,
        tokenAddress
    }: IGetMultiCurrencyAllowanceContractProps): Promise<unknown | number> => {
        setLoading(true)
        try {
            const { provider } = await getRpcProvider() // Can use this instead of injected provider because read does not require private key of wallet and does not interact with wallet

            // Note : get write contract from abi
            const {
                Contract,
                utils: { formatEther }
            } = await import('ethers')
            const contract = new Contract(tokenAddress, _abi, provider)

            // Note : call function
            const result = await contract.allowance(owner, spender)
            // Format result from big number to decimal
            const formattedResult = +formatEther(result)

            setData(formattedResult)
            setLoading(false)

            return formattedResult
        } catch (error: unknown) {
            setError(error)
            setLoading(false)
            throw error
        }
    }

    return { data, loading, onRequest, error }
}

interface ISetMultiCurrencyApproveContractProps {
    owner: string
    spender: string
    value?: number
    tokenAddress: string
}

export const useSetMultiCurrencyApproveContract = () => {
    const { loginType } = useSelector(appSelectorAuthenicationData)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState<number>(undefined)
    const [error, setError] = useState(undefined)

    const onRequest = async ({
        owner,
        spender,
        value,
        tokenAddress
    }: ISetMultiCurrencyApproveContractProps): Promise<unknown | boolean> => {
        setLoading(true)
        try {
            const {
                Contract,
                constants,
                BigNumber,
                utils: { formatEther }
            } = await import('ethers')
            const signer = await getSignerAndDetectNetwork(loginType) // Need to use this because set is write not read

            // Note : get write contract from abi
            const contract = new Contract(tokenAddress, _abi, signer)

            const setValue = value ? BigNumber?.from(value) : constants?.MaxUint256

            // Note : call function
            const approve = await contract.approve(spender, setValue)
            await approve.wait()

            const allowance = await contract.allowance(owner, spender)
            // Format result from big number to decimal
            const formattedResult = +formatEther(allowance)

            setData(formattedResult)
            setLoading(false)

            return formattedResult
        } catch (error: unknown) {
            setError(error)
            setLoading(false)
            throw error
        }
    }

    return { data, loading, onRequest, error }
}

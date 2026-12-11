import { useState } from 'react'
import { useSelector } from 'react-redux'

import { getSignerAndDetectNetwork } from '@helpers/web3-helper'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'

interface ITransferProps {
    nftContractAddress: string
    to: string
    tokenId: string
    amount?: number
    type?: string
}

export const useTransferContract = () => {
    const { loginType } = useSelector(appSelectorAuthenicationData)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState(undefined)
    const [error, setError] = useState(undefined)

    const _abi = [
        {
            inputs: [
                {
                    internalType: 'address',
                    name: 'from',
                    type: 'address'
                },
                {
                    internalType: 'address',
                    name: 'to',
                    type: 'address'
                },
                {
                    internalType: 'uint256',
                    name: 'tokenId',
                    type: 'uint256'
                }
            ],
            name: 'transferFrom',
            outputs: [] as any[],
            stateMutability: 'nonpayable',
            type: 'function'
        },
        {
            inputs: [
                {
                    internalType: 'address',
                    name: 'from',
                    type: 'address'
                },
                {
                    internalType: 'address',
                    name: 'to',
                    type: 'address'
                },
                {
                    internalType: 'uint256',
                    name: 'id',
                    type: 'uint256'
                },
                {
                    internalType: 'uint256',
                    name: 'amount',
                    type: 'uint256'
                },
                {
                    internalType: 'bytes',
                    name: 'data',
                    type: 'bytes'
                }
            ],
            name: 'safeTransferFrom',
            outputs: [] as any[],
            stateMutability: 'nonpayable',
            type: 'function'
        }
    ]

    const onRequest = async ({ nftContractAddress, to, tokenId, amount, type = 'kap721' }: ITransferProps) => {
        setLoading(true)
        try {
            const signer = await getSignerAndDetectNetwork(loginType)

            // Note : convert nft id and amount to bignumber , on contract type(uint256)
            const { BigNumber } = await import('@ethersproject/bignumber')
            const nftTokenId = BigNumber.from(tokenId)

            // Note : get write contract from abi
            const { Contract } = await import('@ethersproject/contracts')
            const contract = new Contract(nftContractAddress, _abi, signer)

            // Note : call function
            let tx
            switch (type) {
                case 'kap721':
                    tx = await contract.transferFrom(signer.getAddress(), to, nftTokenId)
                    break
                case 'kap1155':
                    const amountUint256 = BigNumber.from(amount)
                    tx = await contract.safeTransferFrom(signer.getAddress(), to, nftTokenId, amountUint256, '0x00')
                    break
                default:
                    tx = await contract.transferFrom(signer.getAddress(), to, nftTokenId)
                    break
            }

            setData(tx)
            setLoading(false)
            return tx
        } catch (error) {
            setError(error)
            setLoading(false)
            throw error
        }
    }

    return { data, loading, onRequest, error }
}

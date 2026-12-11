import { useState } from 'react'
import { useSelector } from 'react-redux'

import { getSignerAndDetectNetwork } from '@helpers/web3-helper'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { env } from '@lib/env'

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
                internalType: 'struct INftOffer.OfferMessage',
                name: '_offerMessage',
                type: 'tuple'
            },
            {
                internalType: 'bytes',
                name: '_signature',
                type: 'bytes'
            },
            {
                internalType: 'uint256',
                name: '_acceptAmount',
                type: 'uint256'
            }
        ],
        name: 'offer1155',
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
                internalType: 'struct INftOffer.OfferMessage',
                name: '_offerMessage',
                type: 'tuple'
            },
            {
                internalType: 'bytes',
                name: '_signature',
                type: 'bytes'
            }
        ],
        name: 'offer721',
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
                internalType: 'struct INftOffer.OfferMessage',
                name: '_offerMessage',
                type: 'tuple'
            },
            {
                internalType: 'bytes',
                name: '_signature',
                type: 'bytes'
            }
        ],
        name: 'cancelOffer',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function'
    }
]

// _abiV2 targets the SpaceportOfferV2 contract. Same OfferMessage shape and
// function names (offer721/offer1155/cancelOffer) as V1's _abi -- only the
// contract address (and internalType struct name) differs.
const _abiV2 = [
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
                internalType: 'struct ISpaceportOffer.OfferMessage',
                name: '_offerMessage',
                type: 'tuple'
            },
            {
                internalType: 'bytes',
                name: '_signature',
                type: 'bytes'
            },
            {
                internalType: 'uint256',
                name: '_acceptAmount',
                type: 'uint256'
            }
        ],
        name: 'offer1155',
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
                internalType: 'struct ISpaceportOffer.OfferMessage',
                name: '_offerMessage',
                type: 'tuple'
            },
            {
                internalType: 'bytes',
                name: '_signature',
                type: 'bytes'
            }
        ],
        name: 'offer721',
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
                internalType: 'struct ISpaceportOffer.OfferMessage',
                name: '_offerMessage',
                type: 'tuple'
            },
            {
                internalType: 'bytes',
                name: '_signature',
                type: 'bytes'
            }
        ],
        name: 'cancelOffer',
        outputs: [],
        stateMutability: 'nonpayable',
        type: 'function'
    }
]

export interface IAcceptOfferProps {
    signature: string
    offerMessage: {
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
    acceptAmount?: string
    isV2?: boolean
}

export interface ICancelOfferProps {
    signature: string
    offerMessage: {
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

export const useAcceptOfferContract = () => {
    const { loginType } = useSelector(appSelectorAuthenicationData)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState(undefined)
    const [error, setError] = useState(undefined)

    const onRequest = async ({ offerMessage, signature, acceptAmount, isV2 }: IAcceptOfferProps) => {
        setLoading(true)
        try {
            const { Contract } = await import('ethers')
            const signer = await getSignerAndDetectNetwork(loginType)

            // Note : get write contract from abi
            const contractAddress = isV2
                ? env.NFT_OFFER_CONTRACT_V2
                : env.NFT_OFFER_CONTRACT
            const contract = new Contract(contractAddress, isV2 ? _abiV2 : _abi, signer)

            // Note : call function
            // Note : nftType = 0 is 721 , nftType = 1 is 1155
            let res = undefined
            if (+offerMessage?.nftType === 0) {
                res = await contract.offer721(offerMessage, signature)
                await res.wait()
            }

            if (+offerMessage?.nftType === 1) {
                const payload = {
                    owner: offerMessage?.owner,
                    nftType: Number(offerMessage?.nftType),
                    nftTokenAddress: offerMessage?.nftTokenAddress,
                    nftTokenId: offerMessage?.nftTokenId,
                    amount: Number(offerMessage?.amount),
                    kap20TokenAddress: offerMessage?.kap20TokenAddress,
                    price: offerMessage?.price,
                    startTime: Number(offerMessage?.startTime),
                    endTime: Number(offerMessage?.endTime)
                }
                res = await contract.offer1155(payload, signature, acceptAmount)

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

export const useCancelOfferContract = () => {
    const { loginType } = useSelector(appSelectorAuthenicationData)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState(undefined)
    const [error, setError] = useState(undefined)

    const onRequest = async ({ offerMessage, signature, isV2 }: ICancelOfferProps) => {
        setLoading(true)
        try {
            const { Contract } = await import('ethers')
            const signer = await getSignerAndDetectNetwork(loginType)

            // Note : get write contract from abi
            const contractAddress = isV2
                ? env.NFT_OFFER_CONTRACT_V2
                : env.NFT_OFFER_CONTRACT
            const contract = new Contract(contractAddress, isV2 ? _abiV2 : _abi, signer)

            // Note : call contract ABI cancelOffer (metamask only)
            const cancelOfferResponse = await contract.cancelOffer(offerMessage, signature)

            setData(cancelOfferResponse)
            setLoading(false)
            return cancelOfferResponse
        } catch (error) {
            setError(error)
            setLoading(false)
            throw error
        }
    }

    return { data, loading, onRequest, error }
}

import { useState } from 'react'
import { useSelector } from 'react-redux'

import { getSignerAndDetectNetwork } from '@helpers/web3-helper'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import abi from '@contracts/abis/SpaceportGateway.abi.json'
import { env } from '@lib/env'

import type { IFailedNfts, IGatewayTradeItem, ISpaceportGatewayContract } from './types'


interface IGatewayBatchProps {
    items: IGatewayTradeItem[]
    payWithNative: boolean
}

export const useGatewayBatchContract = () => {
    const { loginType } = useSelector(appSelectorAuthenicationData)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState<{ hash?: string; failedNfts?: Array<IFailedNfts> }>(undefined)
    const [error, setError] = useState(undefined)

    const onRequest = async ({ items, payWithNative }: IGatewayBatchProps): Promise<typeof data> => {
        setLoading(true)
        try {
            const { Contract, BigNumber } = await import('ethers')
            const signer = await getSignerAndDetectNetwork(loginType)

            const gateway = env.NFT_SPACEPORT_GATEWAY
            if (!gateway) throw new Error('SpaceportGateway address not configured')

            const contract = new Contract(gateway, abi as any, signer) as ISpaceportGatewayContract

            const value = payWithNative
                ? items.reduce((acc, item) => {
                      return acc.add(BigNumber.from(item.message.price).mul(BigNumber.from(item.buyAmount)))
                  }, BigNumber.from(0))
                : BigNumber.from(0)

            const txOptions = payWithNative ? { value } : {}
            const res = await contract.batchTrade(items, txOptions)
            const receipt = await res.wait()

            const { utils } = await import('ethers')
            const errorIface = new utils.Interface([
                'event BatchError(bytes signature, uint256 indexed errrorStatus, tuple(address owner,uint256 nftType,address nftTokenAddress,uint256 nftTokenId,uint256 amount,address kap20TokenAddress,uint256 price,uint256 startTime,uint256 endTime) listTradeMessage)'
            ])
            const errorTopic = errorIface.getEventTopic('BatchError')

            const signatures = items.map((i) => i.signature)
            const failedIndex: number[] = []

            if (receipt.transactionHash) {
                for (const log of receipt.logs) {
                    if (log.topics[0] === errorTopic) {
                        const decodedLog = errorIface.parseLog(log)
                        const sig = decodedLog.args[0]
                        failedIndex.push(signatures.indexOf(sig))
                    }
                }
                if (failedIndex.length === items.length) throw new Error('')
            } else {
                throw new Error('')
            }

            const failedNfts: IFailedNfts[] = items
                .filter((_, i) => failedIndex.includes(i))
                .map((item) => ({
                    collectionAddress: item.message.nftTokenAddress,
                    tokenId: item.message.nftTokenId
                }))

            const result = { ...res, failedNfts }
            setData(result)
            setLoading(false)
            return result
        } catch (error) {
            setError(error)
            setLoading(false)
            throw error
        }
    }

    return { data, loading, onRequest, error }
}

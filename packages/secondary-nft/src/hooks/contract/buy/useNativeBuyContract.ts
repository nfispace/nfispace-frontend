import { useState } from 'react'
import { useSelector } from 'react-redux'

import { getSignerAndDetectNetwork } from '@helpers/web3-helper'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import abi from '@contracts/abis/SpaceportGateway.abi.json'
import { env } from '@lib/env'

import { resolveMarketplace } from './marketplaceResolver'
import type { ISpaceportGatewayContract } from './types'
import type { IBuyProps } from './useBuyContract'

export const useNativeBuyContract = () => {
    const { loginType } = useSelector(appSelectorAuthenicationData)
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState(undefined)
    const [error, setError] = useState(undefined)

    const onRequest = async ({ buyMessage, signature, buyAmount, isV2 }: IBuyProps) => {
        setLoading(true)
        try {
            const { Contract, BigNumber } = await import('ethers')
            const signer = await getSignerAndDetectNetwork(loginType)

            const gateway = env.NFT_SPACEPORT_GATEWAY
            if (!gateway) {
                throw new Error('SpaceportGateway address not configured')
            }

            const contract = new Contract(gateway, abi as any, signer) as ISpaceportGatewayContract

            const marketplace = resolveMarketplace(isV2 ? '2' : '1')
            const item = {
                marketplace,
                message: buyMessage,
                signature,
                buyAmount: buyAmount ?? '1',
                payNative: true
            }

            const qty = BigNumber.from(buyAmount ?? '1')
            const value = BigNumber.from(buyMessage?.price).mul(qty)

            let res = undefined
            // Note: nftType = 0 is 721, nftType = 1 is 1155
            if (+buyMessage?.nftType === 0) {
                res = await contract.trade721(item, { value })
                await res.wait()
            } else if (+buyMessage?.nftType === 1) {
                res = await contract.trade1155(item, { value })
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

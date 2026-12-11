import { useCallback, useEffect, useState } from 'react'

import { env } from '@lib/env'

const useGetNativeBalance = (walletAddress?: string) => {
    const [balance, setBalance] = useState<number>(0)
    const [loading, setLoading] = useState(false)

    const fetchBalance = useCallback(async () => {
        if (!walletAddress) {
            setBalance(0)
            return
        }
        setLoading(true)
        try {
            const { providers, utils } = await import('ethers')
            const provider = new providers.JsonRpcProvider(env.RPC_URL)
            const raw = await provider.getBalance(walletAddress)
            setBalance(Number(utils.formatEther(raw)))
        } catch (e) {
            // eslint-disable-next-line no-console
            console.error('useGetNativeBalance', e)
            setBalance(0)
        } finally {
            setLoading(false)
        }
    }, [walletAddress])

    useEffect(() => {
        fetchBalance()
    }, [fetchBalance])

    return { nativeBalance: balance, loading, refetch: fetchBalance }
}

export default useGetNativeBalance

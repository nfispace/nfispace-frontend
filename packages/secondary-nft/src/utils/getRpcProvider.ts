import { env } from '@lib/env'
export const getRpcProvider = async () => {
    const RPC_URL = env.RPC_URL
    const CHAIN_ID = Number(env.CHAIN_ID)

    const { providers } = await import('ethers')
    const provider = new providers.JsonRpcProvider(RPC_URL, CHAIN_ID)
    return {
        provider
    }
}

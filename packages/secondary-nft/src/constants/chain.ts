import { env } from '@lib/env'
/** Symbol of the chain's native gas token (e.g. ETH). */
export const NATIVE_SYMBOL = env.CHAIN_SYMBOL || 'ETH'

/** Symbol of the ERC-20 wrapper of the native token (e.g. WETH). Listings are priced in it. */
export const WRAPPED_NATIVE_SYMBOL = env.WRAPPED_NATIVE_SYMBOL || 'WETH'

/** Display name of the chain (e.g. Sepolia). */
export const CHAIN_NAME = env.CHAIN_NAME || 'Ethereum'

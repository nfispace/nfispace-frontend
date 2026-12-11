import { env } from '@lib/env'
export enum LoginTypeEnum {
    METAMASK = 'METAMASK',
    OKX = 'OKX',
    RABBY = 'RABBY',
    WALLETCONNECT = 'WALLETCONNECT'
}

/** ERC-20 spender the marketplace pulls payment through (approve target). */
export const getTransferRouterSpender = async (): Promise<string> =>
    env.ERC20_SPENDER_CONTRACT

/** NFT operator for setApprovalForAll. */
export const getNFTOperatorAddress = async (): Promise<string> =>
    env.NFT_OPERATOR_CONTRACT

export const getLoggedInInfo = (walletAddress?: string): { _walletAddress?: string; _isLoggedIn: boolean } =>
    walletAddress ? { _walletAddress: walletAddress, _isLoggedIn: true } : { _walletAddress: undefined, _isLoggedIn: false }

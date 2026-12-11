
import { getInjectedProvider, isInjectedLoginType, resolveInjectedRdns } from '@helpers/injected-wallet'
import { getSignMessageData, ISignMessageProps } from '@helpers/sign-message-data'
import { getSignerAndDetectNetwork } from '@helpers/web3-helper'

import { LoginTypeEnum } from './get-login-info'

export const WEB3_SESSION_TOKEN = 'web3_session_token'

export const initWeb3Provider = () => {
    if (typeof window === 'undefined') {
        throw { code: 'WINDOW_NOT_FOUND' }
    }
}

export const getSigner = async (rdns?: string | null) => {
    initWeb3Provider()

    const injectedProvider = getInjectedProvider(rdns)
    await injectedProvider.request({ method: 'eth_requestAccounts' })
    const { providers } = await import('ethers')
    const provider = new providers.Web3Provider(injectedProvider)
    const signer = provider.getSigner()

    return {
        signer,
        provider: injectedProvider
    }
}

/**
 * Sign the typed data for a listing or an offer.
 *
 * Noted : this rejects. It used to `return error` from its own catch, which every caller
 * read as a signature -- `if (signature)` is true for an Error object, and the offer path
 * did not check at all -- so a rejected prompt or an unresolvable wallet was POSTed to the
 * API as the signature. Callers already sit inside a try/catch that opens the error modal.
 */
export const signMessage = async (messageData: ISignMessageProps, loginType: LoginTypeEnum) => {
    try {
        if (loginType === LoginTypeEnum.WALLETCONNECT) {
            // Works from any tab; non-owner tabs forward to the owner.
            const { walletConnectRequest, walletConnectAccounts } = await import('@helpers/walletconnect-provider')
            const accounts = await walletConnectAccounts()
            if (!accounts[0]) throw new Error('No WalletConnect accounts available')
            const data = await getSignMessageData(messageData)
            const signature = await walletConnectRequest({
                method: 'eth_signTypedData_v4',
                params: [accounts[0], JSON.stringify(data)]
            })
            return signature
        }

        // Same guard as getSignerAndDetectNetwork: an unreadable login type must not fall
        // through to the remembered wallet and sign a listing with it.
        if (!isInjectedLoginType(loginType)) throw new Error('Unknown wallet. Please reconnect.')

        const injectedProvider = getInjectedProvider(resolveInjectedRdns(loginType))

        const accounts: string[] =
            ((await injectedProvider.request({
                method: 'eth_requestAccounts'
            })) as string[]) || []

        // Connect to the wallet the reader logged in with
        await getSignerAndDetectNetwork(loginType)
        const data = await getSignMessageData(messageData)

        const signature = await injectedProvider.request({
            method: 'eth_signTypedData_v4',
            params: [accounts?.[0], JSON.stringify(data)]
        })

        return signature
    } catch (error) {
        console.error('Error signing message:', error)
        throw error
    }
}

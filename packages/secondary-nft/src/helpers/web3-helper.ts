import { deleteCookie, getCookie } from 'cookies-next'

import { clearActiveInjectedRdns, getInjectedProvider, isInjectedLoginType, resolveInjectedRdns } from '@helpers/injected-wallet'
import { WEB3_SESSION_TOKEN } from '@utils/ethers-helpers'
import { LoginTypeEnum } from '@utils/get-login-info'
import { CONNECT_WALLET_TRANSACTION_ID } from '@constants/session-storage'
import { env } from '@lib/env'

// Note: clear all cookie about metamask
export const logoutWeb3 = () => {
    // Noted : the remembered wallet has to go with the session. Left behind, the next
    // login resolves through whichever wallet the previous reader picked until they
    // happen to pick one again.
    clearActiveInjectedRdns()
    sessionStorage.removeItem(CONNECT_WALLET_TRANSACTION_ID)
    deleteCookie(WEB3_SESSION_TOKEN)
    deleteCookie('web3_wallet_address')
    deleteCookie('web3_provider')
    deleteCookie('access_token')
}

export const logoutWalletConnect = async () => {
    sessionStorage.removeItem(CONNECT_WALLET_TRANSACTION_ID)
    deleteCookie(WEB3_SESSION_TOKEN)
    deleteCookie('web3_wallet_address')
    deleteCookie('web3_provider')
    deleteCookie('access_token')

    const { destroyWalletConnectProvider } = await import('@helpers/walletconnect-provider')
    await destroyWalletConnectProvider()
}

// Note: get all cookie about metamask
export const getCookiesWeb3 = () => {
    const web3SessionToken = getCookie(WEB3_SESSION_TOKEN)
    const web3WalletAddress = getCookie('web3_wallet_address')
    const web3Provider = getCookie('web3_provider')
    const authToken = getCookie('access_token', { domain: env.DOMAIN })

    return {
        sessionTokenWeb3: web3SessionToken,
        walletAddressWeb3: web3WalletAddress,
        authTokenWeb3: authToken,
        provider: web3Provider as LoginTypeEnum
    }
}

/**
 * The signer for the wallet the reader is logged in with.
 *
 * Takes the login type rather than reading the `web3_provider` cookie, so that the wallet
 * that signs is the one the UI says is connected. The cookie is written only after a
 * signature succeeds and is dropped by some browsers on http://localhost, which left this
 * resolving through a different wallet than every screen was showing.
 */
export const getSignerAndDetectNetwork = async (loginType: LoginTypeEnum) => {
    if (loginType === LoginTypeEnum.WALLETCONNECT) {
        // Works from any tab; non-owner tabs forward to the owner.
        const { getWalletConnectEip1193, walletConnectAccounts } = await import('@helpers/walletconnect-provider')
        const accounts = await walletConnectAccounts()
        if (accounts.length === 0) {
            await logoutWalletConnect()
            throw new Error('WalletConnect session expired. Please reconnect.')
        }
        const {
            providers,
            utils: { hexlify }
        } = await import('ethers')
        const eip1193 = getWalletConnectEip1193()
        const web3Provider = new providers.Web3Provider(eip1193 as any)
        const network = await web3Provider.getNetwork()
        const targetChainId = Number(env.CHAIN_ID) || -1
        if (network.chainId !== targetChainId) {
            try {
                await eip1193.request({
                    method: 'wallet_switchEthereumChain',
                    params: [{ chainId: hexlify(targetChainId) }]
                })
            } catch {
                throw new Error('Incorrect network')
            }
            return new providers.Web3Provider(eip1193 as any).getSigner()
        }
        return web3Provider.getSigner()
    }

    // Noted : only an injected login may fall through to the remembered wallet. Without
    // this guard a login type that is missing or unreadable -- an expired `web3_provider`
    // cookie, or a `secure: true` cookie a browser drops on http://localhost -- reaches
    // `getInjectedProvider()`, which defaults to whichever wallet is remembered and signs
    // with it. Refusing here keeps that a visible failure rather than a silent one.
    if (!isInjectedLoginType(loginType)) throw new Error('Unknown wallet. Please reconnect.')

    const { providers } = await import('ethers')
    // Resolve once and reuse: asking the registry twice could hand back two different
    // objects if the extension re-announced in between. The login type is passed through
    // so that a session with no remembered rdns still resolves its own wallet rather than
    // a default one -- signing as MetaMask under an OKX session is the failure this whole
    // layer exists to prevent.
    const injectedProvider = getInjectedProvider(resolveInjectedRdns(loginType))
    const isCorrectNetwork = await detectNetwork(injectedProvider)

    if (!isCorrectNetwork) throw new Error('Incorrect network')
    const provider = new providers.Web3Provider(injectedProvider)
    const signer = provider.getSigner()

    return signer
}

/**
 * Nudge the wallet onto the configured chain (NEXT_PUBLIC_CHAIN_ID), adding the network if it does not have it.
 *
 * Takes the provider instance rather than a login type because this doubles as a
 * `chainChanged` listener, and that event hands its listener the hex chain id as the
 * first argument -- a positional login type would silently receive `'0x60'`.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const detectNetwork = async (injectedProvider: any) => {
    const {
        providers,
        utils: { hexlify }
    } = await import('ethers')

    if (!injectedProvider) return

    const targetChainId = Number(env.CHAIN_ID) || -1

    const provider = new providers.Web3Provider(injectedProvider)
    const network = await provider.getNetwork()

    try {
        if (network?.chainId !== targetChainId) {
            const hexChainId = hexlify(targetChainId)
            try {
                await injectedProvider.request({
                    method: 'wallet_switchEthereumChain',
                    params: [
                        {
                            chainId: hexChainId
                        }
                    ]
                })
            } catch (e) {
                /* 4902 error from https://docs.metamask.io/wallet/reference/wallet_switchethereumchain */
                await injectedProvider.request({
                    method: 'wallet_addEthereumChain',
                    params: [
                        {
                            chainId: hexChainId,
                            rpcUrls: [env.RPC_URL],
                            chainName: env.CHAIN_NAME,
                            nativeCurrency: {
                                name: env.CHAIN_NATIVE_NAME || env.CHAIN_SYMBOL,
                                symbol: env.CHAIN_SYMBOL,
                                decimals: 18
                            },
                            blockExplorerUrls: [env.CHAIN_BLOCK_EXPLORER_URL]
                        }
                    ]
                })
            }
        }
        return true
    } catch {
        return false
    }
}

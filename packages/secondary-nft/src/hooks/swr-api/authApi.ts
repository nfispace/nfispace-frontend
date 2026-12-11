import { setCookie } from 'cookies-next'
import jwt_decode from 'jwt-decode'
import type { MutationFetcher } from 'swr/mutation'
import useSWRMutation from 'swr/mutation'

import { RDNS_BY_LOGIN_TYPE, getInjectedProvider, resolveInjectedRdns, setActiveInjectedRdns } from '@helpers/injected-wallet'
import { withSignatureTimeout } from '@helpers/transaction-helper'
import { getCookiesWeb3 } from '@helpers/web3-helper'
import useConnectWallet from '@hooks/useConnectWallet'
import { updateAuthData } from '@redux/slice/auth/authenicationDataSlice'
import { useAppDispatch } from '@redux/store'
import { WEB3_SESSION_TOKEN, getSigner, initWeb3Provider } from '@utils/ethers-helpers'
import { LoginTypeEnum } from '@utils/get-login-info'
import { AuthApiAPIGetAuthResponse } from '@services/secondary/data-contracts'
import { CONNECT_WALLET_TRANSACTION_ID } from '@constants/session-storage'
import { api } from '@lib/api'
import { env } from '@lib/env'

/**
 * EIP-1193 reserves 4001 for a request the user turned down, and the WalletConnect
 * modal reports its own close the same way. Everything else reaching the failure
 * branch -- a relay that never answered, an expired proposal, a wallet that refused
 * the namespace -- is a fault worth reporting as one.
 */
const isUserRejectedConnect = (error: unknown): boolean => {
    if (!error) return false
    const { code, message } = error as { code?: number; message?: string }
    if (code === 4001) return true
    return /user rejected|user disapproved|connection request reset/i.test(message || '')
}

const describeConnectError = (error: unknown): string => {
    if (!error) return 'connect() resolved without a session'
    const { code, message } = error as { code?: number; message?: string }
    return [code !== undefined ? `code ${code}` : null, message || String(error)].filter(Boolean).join(': ')
}

interface IJWTResponse {
    aud: string
    exp: number
    iat: number
    iss: string
    sub: string
    wallet_address: string
}

export const useLoginWithWeb3 = () => {
    const dispatch = useAppDispatch()
    const { updateConnectWalletFlow, isCurrentTransaction, getCurrentTransactionID, deleteCurrenctTransactionID } =
        useConnectWallet()

    const LOGIN_SIGNATURE_TTL_SECONDS = Number(env.LOGIN_SIGNATURE_TTL_SECONDS ?? 60)

    const buildAuthMessage = (addr: string, deadline: number) =>
        `Welcome to NFISpace!\n\nClick to sign in and accept the NFISpace Terms of Service (${env.TOS_PATH}) and Privacy Notice (${env.PRIVACY_POLICY_PATH})\n\nThis request will not trigger a blockchain transaction or cost any gas fees.\n\nWallet Address: ${addr.toLowerCase()}\n\nDeadline: ${deadline}`

    const loginWeb3Fetcher: MutationFetcher<
        { message?: string },
        string,
        { type: LoginTypeEnum; transactionID: string; rdns?: string }
    > = async (path: string, options) => {
        const provider = options.arg.type || LoginTypeEnum.METAMASK
        const rdns = options.arg.rdns
        try {
            let walletType = '' // okx , metamask
            let walletAddress = ''
            let message = ''
            let signedMessage: unknown
            let signerProvider: { request: (args: { method: string; params: unknown[] }) => Promise<unknown> }
            const authDeadline = Math.round(Date.now() / 1000) + LOGIN_SIGNATURE_TTL_SECONDS

            if (provider) {
                switch (provider) {
                    case LoginTypeEnum.WALLETCONNECT: {
                        const { getWalletConnectProvider, resetWalletConnectState, destroyWalletConnectProvider } = await import(
                            '@helpers/walletconnect-provider'
                        )
                        // throws in a non-owner tab; pairing must happen on the owner.
                        const wcProvider = await getWalletConnectProvider()

                        if (wcProvider.session) {
                            await wcProvider.disconnect().catch(() => {})
                        }
                        await resetWalletConnectState()

                        let connectError: unknown
                        const connected = await wcProvider
                            .connect()
                            .then(() => !!wcProvider.session)
                            .catch((error: unknown) => {
                                connectError = error
                                return false
                            })

                        if (!connected) {
                            deleteCurrenctTransactionID()
                            sessionStorage.removeItem(CONNECT_WALLET_TRANSACTION_ID)
                            destroyWalletConnectProvider().catch(() => {})

                            // swallowing the reason here made a broken connect
                            // indistinguishable from someone closing the QR -- both showed
                            // "Couldn't connect wallet" and left nothing behind to read.
                            // Closing AppKit's window rejects with "Connection request reset":
                            // the reader ended it themselves, so the flow clears rather than
                            // raising a failure over them or stranding the spinner on loading.
                            if (isUserRejectedConnect(connectError)) {
                                updateConnectWalletFlow({ flow: null })
                                return { message: 'CONNECT-WEB3-WALLET-REJECTED' }
                            }

                            updateConnectWalletFlow({ flow: 'cancel' })
                            console.error(`WalletConnect connect failed - ${describeConnectError(connectError)}`, connectError)
                            return { message: 'CONNECT-WEB3-WALLET-ERROR' }
                        }

                        walletAddress = wcProvider.accounts?.[0] ?? ''
                        if (!walletAddress) throw new Error('No accounts after WalletConnect approval')

                        message = buildAuthMessage(walletAddress, authDeadline)
                        walletType = 'walletconnect'
                        signerProvider = wcProvider
                        break
                    }
                    default: {
                        walletType = provider.toLowerCase()

                        // remembered before the provider is used, not after signing.
                        // Every later resolution -- this login, and every transaction after
                        // a reload -- reads it back, so it has to be set for the signature
                        // request that decides whether this login succeeds at all.
                        if (rdns) setActiveInjectedRdns(rdns)

                        const resolvedRdns = rdns ?? resolveInjectedRdns(provider)

                        // Asking for permissions again is what makes the wallet show its
                        // account picker, rather than silently reusing the last one.
                        // MetaMask is the exception, and it is identified by the rdns it
                        // announced -- not by the login type, which is METAMASK for every
                        // wallet this app has no table entry for and would rob those
                        // wallets of their account picker.
                        if (resolvedRdns !== RDNS_BY_LOGIN_TYPE[LoginTypeEnum.METAMASK]) {
                            await getInjectedProvider(resolvedRdns).request({
                                method: 'wallet_requestPermissions',
                                params: [
                                    {
                                        eth_accounts: {}
                                    }
                                ]
                            })
                        }
                        break
                    }
                }
            }

            if (provider !== LoginTypeEnum.WALLETCONNECT) {
                initWeb3Provider()
                const { signer, provider: injectedProvider } = await getSigner(rdns ?? resolveInjectedRdns(provider))
                walletAddress = await signer.getAddress()

                message = buildAuthMessage(walletAddress, authDeadline)
                signerProvider = injectedProvider
            }

            // the login signature was the one wallet call left unbounded, so a reply
            // the relay never carries leaves the modal spinning with no error and no way out.
            // The signature budget fits: nothing is submitted or mined, only answered.
            signedMessage = await withSignatureTimeout(
                signerProvider.request({
                    method: 'personal_sign',
                    params: [message, walletAddress]
                })
            )

            if (isCurrentTransaction(options?.arg?.transactionID)) {
                const { token } = await api.post<AuthApiAPIGetAuthResponse>(
                    path,
                    {
                        message,
                        signature: signedMessage,
                        wallet_address: walletAddress?.toLowerCase(),
                        wallet_type: walletType
                    },
                    { auth: false }
                )
                const info = jwt_decode<IJWTResponse>(token)
                const expire = new Date(info.exp * 1000)

                setCookie(WEB3_SESSION_TOKEN, token, { secure: true })
                setCookie('web3_wallet_address', walletAddress, { secure: true })
                setCookie('access_token', token, { expires: expire, secure: true })
                setCookie('web3_provider', provider, { secure: true })

                // connecting an injected wallet must not leave a live WalletConnect
                // session behind. Its relay can fire `disconnect` long afterwards, and the
                // handler for that logs the reader out of the wallet they just connected.
                if (provider !== LoginTypeEnum.WALLETCONNECT) {
                    const { destroyWalletConnectProvider } = await import('@helpers/walletconnect-provider')
                    await destroyWalletConnectProvider().catch(() => {})
                }

                updateConnectWalletFlow({
                    flow: null
                })
                sessionStorage.removeItem(CONNECT_WALLET_TRANSACTION_ID)
                // Event GA , Set user id
                if (window && walletAddress) {
                    window.dataLayer = window.dataLayer || []
                    window.dataLayer.push({
                        event: 'login',
                        userId: walletAddress // Dynamically push user ID
                    })
                }

                const { sessionTokenWeb3 } = getCookiesWeb3()

                if (sessionTokenWeb3) {
                    dispatch(
                        updateAuthData({
                            walletAddress: walletAddress,
                            loginType: provider,
                            isLoggedIn: true,
                            isLoading: false,
                            profileImage: null
                        })
                    )
                }

                return {
                    message: 'CONNECT-WEB3-WALLET-SUCCESS'
                }
            }
            deleteCurrenctTransactionID()
            sessionStorage.removeItem(CONNECT_WALLET_TRANSACTION_ID)
            if (provider === LoginTypeEnum.WALLETCONNECT) {
                const { destroyWalletConnectProvider } = await import('@helpers/walletconnect-provider')
                destroyWalletConnectProvider().catch(() => {})
            }
            updateConnectWalletFlow({ flow: 'cancel' })
            return { message: 'CONNECT-WEB3-WALLET-CANCELLED' }
        } catch (error) {
            // another tab owning WalletConnect is an answer, not a fault -- the flow
            // below already handles it. Logging it on the error channel put Next's red runtime
            // overlay in front of the reader for something the app had dealt with.
            //
            // Matched by name, not instanceof: the provider is only ever imported dynamically
            // to keep it out of the entry bundle, and naming the class here would pull it in
            // for every login, WalletConnect or not.
            const isBusy = (error as { name?: string })?.name === 'WalletConnectBusyError'
            if (!isBusy) {
                console.error('[connect-wallet] failed', error)
            }
            if (getCurrentTransactionID()) {
                updateConnectWalletFlow({
                    flow: 'cancel'
                })
            }
            deleteCurrenctTransactionID()
            if (provider === LoginTypeEnum.WALLETCONNECT && !isBusy) {
                // Not on the busy path: the client belongs to the other tab, and tearing it
                // down from here would take that tab's session with it.
                const { destroyWalletConnectProvider } = await import('@helpers/walletconnect-provider')
                destroyWalletConnectProvider().catch(() => {})
            }
            return { message: isBusy ? 'CONNECT-WEB3-WALLET-BUSY' : 'CONNECT-WEB3-WALLET-ERROR' }
        }
    }

    const {
        data: loginWeb3Response,
        trigger: loginWeb3Trigger,
        isMutating: loginWeb3Mutating,
        error: loginWeb3Error
    } = useSWRMutation('/auth/login', loginWeb3Fetcher)

    return { loginWeb3Response, loginWeb3Trigger, loginWeb3Mutating, loginWeb3Error }
}

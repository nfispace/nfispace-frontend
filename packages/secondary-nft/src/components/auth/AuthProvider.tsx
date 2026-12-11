import { useCallback, useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'

import { startEip6963Discovery } from '@helpers/eip6963-registry'
import { isInjectedLoginType, resolveInjectedRdns } from '@helpers/injected-wallet'
import { detectNetwork, getCookiesWeb3, logoutWeb3, logoutWalletConnect } from '@helpers/web3-helper'
import { useLoginWithWeb3 } from '@hooks/swr-api/authApi'
import useConnectWallet from '@hooks/useConnectWallet'
import { useInjectedWallets } from '@hooks/useInjectedWallets'
import { useIsWeb3Wallet } from '@hooks/useIsWeb3Wallet'
import { useLogoutMetamask } from '@hooks/useLogoutWeb3'
import { appSelectorAuthenicationData, updateAuthData, updateLogOutAuthData } from '@redux/slice/auth/authenicationDataSlice'
import { useAppDispatch } from '@redux/store'
import { LoginTypeEnum, getLoggedInInfo } from '@utils/get-login-info'

const AuthProvider = () => {
    const dispatch = useAppDispatch()
    const { walletAddress, loginType, isLoggedIn } = useSelector(appSelectorAuthenicationData)
    const isWeb3Wallet = useIsWeb3Wallet()
    const { loginWeb3Trigger } = useLoginWithWeb3()
    const { createNewTransactionID } = useConnectWallet()

    const handleLogoutMetamask = useLogoutMetamask()

    const injectedWallets = useInjectedWallets()
    // The provider instance for the wallet the reader logged in with, or undefined while
    // that wallet has not announced yet. Depending on the instance (rather than a boolean)
    // means the listener effect re-binds when an extension reloads and hands out a new one.
    const activeInjectedRdns = isInjectedLoginType(loginType) ? resolveInjectedRdns(loginType) : null
    const activeInjectedProvider = activeInjectedRdns
        ? injectedWallets.find((wallet) => wallet.info.rdns === activeInjectedRdns)?.provider
        : undefined

    // Noted : read by the wallet listeners so they can tell whether the session they were
    // attached for is still the current one. Capturing `loginType` in the effect closure
    // and comparing it against itself -- which is what this guard used to do -- can only
    // ever be true, so it protected nothing.
    const loginTypeRef = useRef(loginType)
    loginTypeRef.current = loginType

    const updateAuthDataFromCookie = (wallet_metamask: string, session_token_metamask: string, provider?: LoginTypeEnum) => {
        const { _walletAddress, _isLoggedIn } = getLoggedInInfo(wallet_metamask)

        if (session_token_metamask) {
            dispatch(
                updateAuthData({
                    walletAddress: _walletAddress,
                    loginType: provider,
                    isLoggedIn: _isLoggedIn,
                    isLoading: false,
                    profileImage: null
                })
            )
        } else {
            dispatch(updateLogOutAuthData())
        }
    }

    const setStateAuthentication = async () => {
        const { sessionTokenWeb3, walletAddressWeb3, authTokenWeb3, provider } = getCookiesWeb3()

        // WC-specific restore: verify relay session is still alive
        if (provider === LoginTypeEnum.WALLETCONNECT) {
            if (sessionTokenWeb3) {
                const { getWalletConnectProvider, claimWalletConnectLeadership } = await import(
                    '@helpers/walletconnect-provider'
                )

                // Only the owner tab may initialise the SDK; other tabs trust the cookie.
                if (!(await claimWalletConnectLeadership())) {
                    if (walletAddressWeb3) {
                        dispatch(
                            updateAuthData({
                                walletAddress: walletAddressWeb3,
                                loginType: LoginTypeEnum.WALLETCONNECT,
                                isLoggedIn: true,
                                isLoading: false,
                                profileImage: null
                            })
                        )
                    } else {
                        dispatch(updateLogOutAuthData())
                    }
                    return
                }

                try {
                    const wcProvider = await getWalletConnectProvider()
                    const hasSession = wcProvider.session && wcProvider.accounts?.length > 0

                    if (!hasSession) {
                        await logoutWalletConnect()
                        dispatch(updateLogOutAuthData())
                        return
                    }

                    // Noted : the cookie and the relay session are stored separately -- one
                    // here, one in WalletConnect's own IndexedDB -- so they can come back
                    // disagreeing. Switching accounts in the phone wallet while this tab is
                    // closed is enough: the session then serves an address the backend never
                    // issued this token for, and restoring it would sign as the new account
                    // under the old session.
                    if (wcProvider.accounts[0]?.toLowerCase() !== walletAddressWeb3?.toString().toLowerCase()) {
                        await logoutWalletConnect()
                        dispatch(updateLogOutAuthData())
                        return
                    }

                    dispatch(
                        updateAuthData({
                            walletAddress: wcProvider.accounts[0],
                            loginType: LoginTypeEnum.WALLETCONNECT,
                            isLoggedIn: true,
                            isLoading: false,
                            profileImage: null
                        })
                    )
                    return
                } catch {
                    await logoutWalletConnect()
                    dispatch(updateLogOutAuthData())
                    return
                }
            } else {
                dispatch(updateLogOutAuthData())
                return
            }
        }

        if (sessionTokenWeb3 && walletAddressWeb3 && !authTokenWeb3) {
            logoutWeb3()
            updateAuthDataFromCookie('', '')
        } else {
            updateAuthDataFromCookie(walletAddressWeb3, sessionTokenWeb3, provider)
        }
    }

    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.visibilityState === 'visible') {
                setStateAuthentication()
            }
        }

        window.addEventListener('visibilitychange', handleVisibilityChange)

        // Initial check on component mount
        setStateAuthentication()

        return () => window.removeEventListener('visibilitychange', handleVisibilityChange)
    }, [])

    // Noted : announcements can fire before React mounts, so the registry module also
    // listens at import time; this pair only covers the component's own lifetime.
    useEffect(() => startEip6963Discovery(), [])

    // Noted : wallet events used to be wired to whichever provider a global slot happened
    // to hold, attached without ever removing `chainChanged`, and handled without asking
    // which wallet had emitted. With several extensions installed that let an event from
    // one wallet drive the session of another. Everything here binds to one resolved
    // instance and is removed from that same instance.
    useEffect(() => {
        if (!isWeb3Wallet || !isInjectedLoginType(loginType) || !isLoggedIn || !walletAddress) return
        // Not announced yet -- re-runs when useInjectedWallets sees it.
        if (!activeInjectedProvider) return

        const provider = activeInjectedProvider
        const loginTypeAtAttach = loginType
        const addressAtAttach = walletAddress

        // A listener left over from a wallet the reader has since moved away from must not
        // act on the current session. The redux login type is the guard: it is what the
        // effect deps already track, and unlike the cookie it is readable on http://localhost,
        // where `secure: true` cookies are dropped by some browsers. It is read through a
        // ref so the comparison sees the login type as it is now, not as it was at attach.
        const isStillActiveWallet = () => loginTypeAtAttach === loginTypeRef.current

        const onAccountsChanged = async (accounts: string[]) => {
            if (!isStillActiveWallet()) return

            // An empty array means the reader disconnected this site from inside the wallet.
            // Prompting them to sign back in would be arguing with that.
            if (!accounts?.length) {
                handleLogoutMetamask()
                return
            }

            if (accounts[0]?.toLowerCase() === addressAtAttach?.toLowerCase()) return

            const transactionID = createNewTransactionID()
            const res = await loginWeb3Trigger({
                type: loginTypeAtAttach,
                transactionID: transactionID
            })
            if (res?.message !== 'CONNECT-WEB3-WALLET-SUCCESS') {
                handleLogoutMetamask()
            }
        }

        const onChainChanged = () => {
            if (!isStillActiveWallet()) return
            void detectNetwork(provider)
        }

        provider.on('accountsChanged', onAccountsChanged)
        provider.on('chainChanged', onChainChanged)

        // Check the chain once on attach. This replaces a `provider.emit('chainChanged')`
        // call, which fired every other listener on that provider -- including other
        // libraries' and other tabs of the same extension.
        void detectNetwork(provider)

        return () => {
            provider.removeListener?.('accountsChanged', onAccountsChanged)
            provider.removeListener?.('chainChanged', onChainChanged)
        }
    }, [loginType, isLoggedIn, walletAddress, activeInjectedProvider, isWeb3Wallet])

    const handleWcDisconnect = useCallback(() => {
        logoutWalletConnect()
            .then(() => dispatch(updateLogOutAuthData()))
            .catch(() => dispatch(updateLogOutAuthData()))
    }, [dispatch])

    useEffect(() => {
        if (loginType !== LoginTypeEnum.WALLETCONNECT || !isLoggedIn) return

        // Noted : `provider` used to be assigned inside the async body, so a cleanup that
        // ran before the import resolved saw null, removed nothing, and the listener
        // attached afterwards -- for good. A later relay disconnect then logged the reader
        // out of whatever wallet they had moved on to.
        let cancelled = false
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        let attached: any = null

        ;(async () => {
            const { getExistingWalletConnectProvider } = await import('@helpers/walletconnect-provider')
            const provider = getExistingWalletConnectProvider()
            if (cancelled || !provider) return
            attached = provider
            provider.on('disconnect', handleWcDisconnect)
        })()

        return () => {
            cancelled = true
            attached?.removeListener?.('disconnect', handleWcDisconnect)
        }
    }, [loginType, isLoggedIn, handleWcDisconnect])

    return <></>
}

export default AuthProvider

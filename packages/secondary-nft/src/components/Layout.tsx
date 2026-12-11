import { GoogleTagManager } from '@next/third-parties/google'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'

import { MetamaskIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/MetamaskIcon'
import { OKXIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/OKXIcon'
import { RabbyIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/RabbyIcon'
import { WalletConnectIcon } from '@marketplace/secondary-nft-uikit/src/components/atoms/Icons/WalletConnectIcon'

import { EIP6963ProviderDetail } from '@helpers/eip6963-registry'
import { RDNS_BY_LOGIN_TYPE, getLoginTypeForRdns, resolveInjectedRdns } from '@helpers/injected-wallet'
import { getCookiesWeb3, logoutWeb3 } from '@helpers/web3-helper'
import { useLoginWithWeb3 } from '@hooks/swr-api/authApi'
import useConnectWallet from '@hooks/useConnectWallet'
import { useInjectedWallets } from '@hooks/useInjectedWallets'
import { updateLogOutAuthData } from '@redux/slice/auth/authenicationDataSlice'
import { appConnectWalletFlow } from '@redux/slice/auth/connectWalletFlowSlice'
import { appSelectorWalletModal } from '@redux/slice/auth/selectWalletModalSlice'
import { useAppDispatch } from '@redux/store'
import { LoginTypeEnum } from '@utils/get-login-info'
import { env } from '@lib/env'

import Footer from './footer/footer'
import NavBar from './header/navbar'

const TosAndPrivacyNoticeModal = dynamic(() => import('./Modal/TosAndPrivacyNoticeModal'), { ssr: false })
const ErrorModal = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/ErrorModal/ErrorModal'), {
    ssr: false
})
const ConnectWalletModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/ConnectWalletModal/ConnectWalletModal'),
    { ssr: false }
)
const ConnectWalletLoadingModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/ConnectWalletLoadingModal/ConnectWalletLoadingModal'),
    { ssr: false }
)
const ConnectWalletFailModal = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/organisms/ConnectWalletFailModal/ConnectWalletFailModal'),
    { ssr: false }
)

interface ILayoutProps {
    className?: string
    children: React.ReactNode
    isShowFooter?: boolean
}

const Layout = ({ children, isShowFooter = false }: ILayoutProps) => {
    const { t } = useTranslation()

    const injectedWallets = useInjectedWallets()


    const { loginWeb3Trigger } = useLoginWithWeb3()

    const {
        toggleSelectWalletModal,
        updateConnectWalletFlow,
        createNewTransactionID,
        deleteCurrenctTransactionID,
        closeSelectWalletModal,
        openSelectWalletModal
    } = useConnectWallet()

    const dispatch = useAppDispatch()
    const isOpenSelectWalletModal = useSelector(appSelectorWalletModal)
    const isConnectWalletFlow = useSelector(appConnectWalletFlow)

    const [openErrorModal, setOpenErrorModal] = useState(false)

    // What the wallet currently being connected announced about itself. Redux only carries
    // the login type, which collapses every unrecognised wallet onto 'metamask'.
    const [connectingWallet, setConnectingWallet] = useState<{ name: string; icon: JSX.Element } | null>(null)

    if (typeof window !== 'undefined') {
        window.history.scrollRestoration = 'manual'
    }

    useEffect(() => {
        const handleFocus = () => {
            const { authTokenWeb3, sessionTokenWeb3, walletAddressWeb3 } = getCookiesWeb3()

            // Note : access token metamask has expired after login by metamask
            if (sessionTokenWeb3 && walletAddressWeb3 && !authTokenWeb3) {
                logoutWeb3()
                dispatch(updateLogOutAuthData())
                setOpenErrorModal(true)
            }
        }

        window.addEventListener('focus', handleFocus)

        return () => {
            window.removeEventListener('focus', handleFocus)
        }
    }, [])

    // Art this app ships, keyed by the rdns that announces it -- NOT by the login type.
    // `getLoginTypeForRdns` answers METAMASK for every wallet with no table entry, so
    // keying on it drew the MetaMask logo next to an unknown wallet's own name.
    const BUNDLED_ICON_BY_RDNS: Record<string, (size: number) => JSX.Element> = {
        'io.metamask': (size) => <MetamaskIcon size={size} />,
        'com.okex.wallet': (size) => <OKXIcon size={size} />,
        'io.rabby': (size) => <RabbyIcon size={size} />
    }

    // Anything this app ships no art for is drawn with the icon the wallet itself
    // announced, so a new wallet needs no assets from us.
    const walletIcon = (wallet: EIP6963ProviderDetail, size: number) =>
        BUNDLED_ICON_BY_RDNS[wallet.info.rdns]?.(size) ?? (
            // Announced icons are `data:` URIs, which next/image cannot optimise and would
            // only wrap in a loader that has nothing to fetch. Sized inline because an
            // announced icon has no intrinsic size to fall back on.
            // eslint-disable-next-line @next/next/no-img-element
            <img alt={wallet.info.name} className='rounded' src={wallet.info.icon} style={{ width: size, height: size }} />
        )

    /**
     * Log in with the wallet the reader actually clicked.
     *
     * The rdns comes from that wallet's own announcement, so there is nothing to guess and
     * no way for a wallet this app has never heard of to be unreachable.
     */
    const handleInjectedLogin = (wallet: EIP6963ProviderDetail) => {
        const loginType = getLoginTypeForRdns(wallet.info.rdns)
        const transactionID = createNewTransactionID()

        // Noted : the login type is METAMASK for every wallet with no table entry, so the
        // loading modal cannot be left to derive its logo and name from it -- that is how
        // an unknown wallet ended up asking the reader to check MetaMask. What the wallet
        // announced about itself is kept here and handed to the modal instead.
        setConnectingWallet({ name: wallet.info.name, icon: walletIcon(wallet, 48) })

        toggleSelectWalletModal()
        updateConnectWalletFlow({
            walletType: loginType.toLowerCase() as 'metamask' | 'okx' | 'rabby',
            flow: 'loading'
        })
        loginWeb3Trigger({ type: loginType, transactionID, rdns: wallet.info.rdns })
    }

    // Send the reader somewhere they can install a wallet this app can name but that has
    // not announced itself. Only these three are listed: an unknown wallet cannot be
    // offered an install link, and an installed one never reaches here.
    const openInstallLink = (loginType: LoginTypeEnum) => {
        const ua = navigator.userAgent
        const isIOS = /iphone|ipad|ipod|ios/i.test(ua)
        const isAndroid = /android|XiaoMi|MiuiBrowser/i.test(ua)

        if (loginType === LoginTypeEnum.OKX) {
            if (/OKApp/i.test(ua)) return
            if (isIOS) {
                window.open('https://apps.apple.com/us/app/okx-buy-bitcoin-btc-crypto/id1327268470')
            } else if (isAndroid) {
                window.open('https://play.google.com/store/apps/details?id=com.okinc.okex.gp&pli=1')
            } else {
                window.open(
                    'https://www.okx.com/download?deeplink=' +
                        encodeURIComponent('okx://wallet/dapp/url?dappUrl=' + encodeURIComponent(location.href))
                )
            }
            return
        }

        if (loginType === LoginTypeEnum.RABBY) {
            if (isIOS) {
                window.open('https://apps.apple.com/us/app/rabby-wallet-crypto-evm/id6474381673')
            } else if (isAndroid) {
                window.open('https://play.google.com/store/apps/details?id=com.debank.rabbymobile')
            } else {
                window.open('https://rabby.io/')
            }
            return
        }

        window.open(process?.env?.NEXT_PUBLIC_METAMASK_DEEP_LINKS)
    }

    const handleWalletConnectLogin = () => {
        const transactionID = createNewTransactionID()
        setConnectingWallet(null)
        closeSelectWalletModal()
        updateConnectWalletFlow({
            walletType: 'walletconnect',
            flow: 'loading'
        })
        loginWeb3Trigger({ type: LoginTypeEnum.WALLETCONNECT, transactionID })
    }

    const FormatDescriptionModalLoading = (walletType: 'metamask' | 'okx' | 'rabby' | 'walletconnect') => {
        switch (walletType) {
            case 'metamask':
                return t('secondary:COMMON_METAMASK')
            case 'okx':
                return t('secondary:COMMON_OKX_WALLET')
            case 'rabby':
                return t('secondary:COMMON_RABBY_WALLET')
            case 'walletconnect':
                return t('secondary:COMMON_WALLET_CONNECT')
            default:
                return null
        }
    }

    const INSTALL_PROMPT_WORDING: Partial<Record<LoginTypeEnum, string>> = {
        [LoginTypeEnum.METAMASK]: t('secondary:COMMON_METAMASK'),
        [LoginTypeEnum.OKX]: t('secondary:COMMON_OKX_WALLET'),
        [LoginTypeEnum.RABBY]: t('secondary:COMMON_RABBY_WALLET')
    }

    // A wallet that announced itself, named and drawn by its own announcement.
    const announcedWalletRow = (wallet: EIP6963ProviderDetail) => ({
        name: wallet.info.rdns,
        isInstalled: true,
        icon: walletIcon(wallet, 24),
        onClick: () => handleInjectedLogin(wallet),
        wording: wallet.info.name
    })

    // A known wallet's fixed slot: the announced one if it is installed, otherwise a row
    // that points somewhere the reader can install it.
    const knownWalletRow = (loginType: LoginTypeEnum) => {
        const rdns = RDNS_BY_LOGIN_TYPE[loginType]
        const announced = injectedWallets.find((wallet) => wallet.info.rdns === rdns)
        if (announced) return announcedWalletRow(announced)
        return {
            name: loginType.toLowerCase(),
            isInstalled: false,
            icon: BUNDLED_ICON_BY_RDNS[rdns]?.(24),
            onClick: () => openInstallLink(loginType),
            wording: INSTALL_PROMPT_WORDING[loginType]
        }
    }

    // Wallets this app has no slot for still get a row, after the fixed ones.
    const knownRdns = new Set(Object.values(RDNS_BY_LOGIN_TYPE))
    const otherWallets = injectedWallets.filter((wallet) => !knownRdns.has(wallet.info.rdns)).map(announcedWalletRow)

    // Fixed order, unchanged from before wallets were discovered at runtime.
    const WALLETS = [
        knownWalletRow(LoginTypeEnum.METAMASK),
        {
            name: 'walletconnect',
            isInstalled: false,
            icon: <WalletConnectIcon size={24} />,
            onClick: handleWalletConnectLogin,
            wording: t('secondary:COMMON_WALLET_CONNECT')
        },
        knownWalletRow(LoginTypeEnum.OKX),
        knownWalletRow(LoginTypeEnum.RABBY),
        ...otherWallets
    ]

    return (
        <div className='bg-colors-background-primary h-auto w-full min-w-[320px] max-w-full'>
            <NavBar
                onConnect={() => {
                    toggleSelectWalletModal()
                }}
            />

            <div
                className={`desktop:px-12 desktop:py-10 mobile:pb-[48px] tablet:px-6 mt-20 flex w-full flex-col items-center overflow-hidden px-4 py-6`}
            >
                <div className='w-full max-w-[1824px]'>{children}</div>
            </div>

            <ConnectWalletModal
                isOpen={isOpenSelectWalletModal.open}
                onClose={() => toggleSelectWalletModal()}
                wallets={WALLETS}
                wordings={{
                    title: t('secondary:COMMON_CONNECT_WALLET'),
                    conditionLogin: t('secondary:COMMON_CONDITION_LOGIN'),
                    install: t('secondary:COMMON_INSTALLED')
                }}
            />

            {isConnectWalletFlow?.flow === 'loading' && (
                <ConnectWalletLoadingModal
                    isTransform={false}
                    logo={connectingWallet?.icon}
                    onClickBack={() => {
                        updateConnectWalletFlow({
                            flow: null
                        })

                        deleteCurrenctTransactionID()
                        toggleSelectWalletModal()
                    }}
                    onClose={() => {
                        updateConnectWalletFlow({
                            flow: null
                        })
                        deleteCurrenctTransactionID()
                    }}
                    type={isConnectWalletFlow?.walletType}
                    visible={isConnectWalletFlow?.flow === 'loading'}
                    wordings={{
                        description: `${t('secondary:CONNECT_WALLET_LOADING_DESCRIPTION')} ${
                            connectingWallet?.name ?? FormatDescriptionModalLoading(isConnectWalletFlow?.walletType)
                        }`,
                        button: t('secondary:CONNECT_WALLET_LOADING_BUTTON')
                    }}
                />
            )}
            <ConnectWalletFailModal
                isTransform={true}
                onClickBack={() => {
                    updateConnectWalletFlow({
                        flow: null
                    })
                    deleteCurrenctTransactionID()
                    toggleSelectWalletModal()
                }}
                onClickRetry={() => {
                    const walletType = isConnectWalletFlow?.walletType
                    if (!walletType) return

                    if (walletType === 'walletconnect') {
                        const transactionID = createNewTransactionID()
                        setConnectingWallet(null)
                        updateConnectWalletFlow({ walletType: 'walletconnect', flow: 'loading' })
                        loginWeb3Trigger({ type: LoginTypeEnum.WALLETCONNECT, transactionID })
                        return
                    }

                    // Retry the wallet that was actually being used. The remembered rdns
                    // names it; the login type only stands in for a session that predates
                    // the rdns being stored.
                    const rdns = resolveInjectedRdns(walletType.toUpperCase() as LoginTypeEnum)
                    const wallet = rdns ? injectedWallets.find((item) => item.info.rdns === rdns) : undefined

                    // Noted : the wallet has stopped announcing -- the extension was
                    // reloaded or disabled since the attempt failed. Retrying would resolve
                    // nothing, so the reader is sent back to the picker rather than left
                    // pressing a button that does nothing at all.
                    if (!wallet) {
                        updateConnectWalletFlow({ flow: null })
                        deleteCurrenctTransactionID()
                        openSelectWalletModal()
                        return
                    }

                    const transactionID = createNewTransactionID()
                    setConnectingWallet({ name: wallet.info.name, icon: walletIcon(wallet, 48) })
                    updateConnectWalletFlow({ walletType, flow: 'loading' })
                    loginWeb3Trigger({ type: getLoginTypeForRdns(wallet.info.rdns), transactionID, rdns: wallet.info.rdns })
                }}
                onClose={() => {
                    updateConnectWalletFlow({
                        flow: null
                    })

                    deleteCurrenctTransactionID()
                }}
                type={isConnectWalletFlow?.walletType}
                visible={isConnectWalletFlow?.flow === 'cancel'}
                wordings={{
                    header: t('secondary:CONNECT_WALLET_FAIL_HEADER'),
                    description: t('secondary:CONNECT_WALLET_FAIL_DESCRIPTION'),
                    button: t('secondary:CONNECT_WALLET_FAIL_BUTTON')
                }}
            />
            {openErrorModal && (
                <ErrorModal
                    onClose={() => window.location.reload()}
                    visible={openErrorModal}
                    wordings={{
                        title: t('secondary:ERROR_TITLE_EXPIRED'),
                        description: t('secondary:ERROR_MESSAGE_EXPIRED'),
                        buttonLabel: t('secondary:COMMON_CLOSE')
                    }}
                />
            )}
            <TosAndPrivacyNoticeModal />
            {isShowFooter && <Footer />}
            {/* Note : enable google */}
            {env.APP_ENV === 'production' && <GoogleTagManager gtmId={env.GTM_ID} />}
        </div>
    )
}

export default Layout

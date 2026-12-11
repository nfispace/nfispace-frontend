import { usePathname, useRouter } from 'next/navigation'
import { useCallback } from 'react'
import { useSelector } from 'react-redux'

import { logoutWalletConnect, logoutWeb3 } from '@helpers/web3-helper'
import { appSelectorAuthenicationData, updateLogOutAuthData } from '@redux/slice/auth/authenicationDataSlice'
import { clearAllCurrencyBalance } from '@redux/slice/balance/multiCurrencyBalanceSlice'
import { useAppDispatch } from '@redux/store'
import { LoginTypeEnum } from '@utils/get-login-info'

import { useIsWeb3Wallet } from './useIsWeb3Wallet'

export const useLogoutMetamask = () => {
    const router = useRouter()
    const isWeb3Wallet = useIsWeb3Wallet()
    const dispatch = useAppDispatch()
    const pathname = usePathname()
    const { walletAddress, loginType } = useSelector(appSelectorAuthenicationData)

    return useCallback(async () => {
        if (walletAddress) {
            if (loginType === LoginTypeEnum.WALLETCONNECT) {
                try { await logoutWalletConnect() } catch {}
            } else if (isWeb3Wallet) {
                logoutWeb3()
            }
            dispatch(updateLogOutAuthData())
            dispatch(clearAllCurrencyBalance())
            localStorage.removeItem('multiCurrencyBalance')
            if (!pathname.includes('/profile/')) {
                router.refresh()
            }
        }
    }, [walletAddress, loginType, dispatch, pathname, router])
}

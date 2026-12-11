import { useSelector } from 'react-redux'

import useConnectWallet from '@hooks/useConnectWallet'
import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'

/** Wraps an action so it opens the wallet picker instead when the user is not logged in. */
export const useRequireLogin = () => {
    const { isLoggedIn } = useSelector(appSelectorAuthenicationData)
    const { toggleSelectWalletModal } = useConnectWallet()

    return <A extends unknown[], R>(action: (...args: A) => R) =>
        (...args: A) =>
            isLoggedIn ? action(...args) : toggleSelectWalletModal()
}

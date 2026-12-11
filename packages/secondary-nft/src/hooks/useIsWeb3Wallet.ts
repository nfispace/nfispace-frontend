import { useSelector } from 'react-redux'

import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { LoginTypeEnum } from '@utils/get-login-info'

export const useIsWeb3Wallet = () => {
    const { loginType } = useSelector(appSelectorAuthenicationData)
    return (
        loginType === LoginTypeEnum.METAMASK ||
        loginType === LoginTypeEnum.OKX ||
        loginType === LoginTypeEnum.RABBY ||
        loginType === LoginTypeEnum.WALLETCONNECT
    )
}

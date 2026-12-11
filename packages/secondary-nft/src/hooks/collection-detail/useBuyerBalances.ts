import useGetNativeBalance from '@hooks/useGetNativeBalance'
import useGetUserMultiCurrencyBalance from '@hooks/useGetUserMultiCurrencyBalance'
import { useIsWeb3Wallet } from '@hooks/useIsWeb3Wallet'

export interface IBuyerBalances {
    nativeBalance: number
    multiCurrencyBalance: Record<string, number>
    isWeb3Wallet: boolean
}

/** Balances the checkout and sweep modals compare against. Loaded up front so they are ready when a modal opens. */
export const useBuyerBalances = (walletAddress?: string): IBuyerBalances => {
    const { multiCurrencyBalance } = useGetUserMultiCurrencyBalance()
    const { nativeBalance } = useGetNativeBalance(walletAddress)
    const isWeb3Wallet = useIsWeb3Wallet()

    return { nativeBalance, multiCurrencyBalance, isWeb3Wallet }
}

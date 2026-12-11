
import { LoginTypeEnum } from '@utils/get-login-info'

import { getEip6963Provider } from './eip6963-registry'

const ACTIVE_INJECTED_RDNS_KEY = 'active_injected_rdns'

/**
 * Which `wallet_type` the API is told about, for a wallet announcing this rdns.
 *
 * This is a label, nothing more. The backend's `WalletType` is a closed set --
 * metamask / next / okx / rabby -- and its auth middleware treats everything that is not
 * `next` as a signature wallet, so an unlisted wallet is accepted and simply recorded
 * under the default.
 *
 * Deliberately NOT the thing that resolves a provider: an rdns that guesses wrong here
 * mislabels a row, where the old lookup-by-login-type turned the same wrong guess into a
 * `WALLET_NOT_FOUND` that made the wallet unusable.
 */
const WALLET_TYPE_BY_RDNS: Record<string, LoginTypeEnum> = {
    'io.metamask': LoginTypeEnum.METAMASK,
    'com.okex.wallet': LoginTypeEnum.OKX,
    'io.rabby': LoginTypeEnum.RABBY
}

export const getLoginTypeForRdns = (rdns: string): LoginTypeEnum =>
    WALLET_TYPE_BY_RDNS[rdns] ?? LoginTypeEnum.METAMASK

export const isInjectedLoginType = (loginType: LoginTypeEnum): boolean =>
    loginType === LoginTypeEnum.METAMASK || loginType === LoginTypeEnum.OKX || loginType === LoginTypeEnum.RABBY

/** The rdns each known login type is expected to announce, for the install-prompt rows. */
export const RDNS_BY_LOGIN_TYPE: Partial<Record<LoginTypeEnum, string>> = {
    [LoginTypeEnum.METAMASK]: 'io.metamask',
    [LoginTypeEnum.OKX]: 'com.okex.wallet',
    [LoginTypeEnum.RABBY]: 'io.rabby'
}

/**
 * The rdns of the wallet the reader picked, remembered across reloads.
 *
 * Written when a login is attempted rather than when it succeeds: the provider has to be
 * resolvable for the signature request that decides success in the first place.
 */
export const setActiveInjectedRdns = (rdns: string): void => {
    if (typeof window === 'undefined') return
    try {
        window.localStorage.setItem(ACTIVE_INJECTED_RDNS_KEY, rdns)
    } catch {}
}

/**
 * What was remembered, or null.
 *
 * Noted : deliberately no default. This used to fall back to `io.metamask`, which meant a
 * session whose rdns was never recorded -- one that predates the rdns being stored at all,
 * or one where the localStorage write threw (Safari private mode swallows it above) --
 * silently resolved MetaMask and signed with it while every screen said OKX. Callers that
 * know the login type should use `resolveInjectedRdns`; the rest must handle null.
 */
const getActiveInjectedRdns = (): string | null => {
    if (typeof window === 'undefined') return null
    try {
        return window.localStorage.getItem(ACTIVE_INJECTED_RDNS_KEY) || null
    } catch {
        return null
    }
}

/**
 * The rdns to resolve a provider through for a login type.
 *
 * The remembered wallet wins -- it is the one the reader actually clicked, and it is the
 * only way to reach a wallet this app has no table entry for. Falling back to the rdns the
 * login type is expected to announce keeps a pre-existing session pointing at its own
 * wallet instead of at whatever the default used to be.
 */
export const resolveInjectedRdns = (loginType?: LoginTypeEnum): string | null =>
    getActiveInjectedRdns() ?? (loginType ? RDNS_BY_LOGIN_TYPE[loginType] ?? null : null)

export const clearActiveInjectedRdns = (): void => {
    if (typeof window === 'undefined') return
    try {
        window.localStorage.removeItem(ACTIVE_INJECTED_RDNS_KEY)
    } catch {}
}

/**
 * The provider announced under one rdns, or a throw naming what was missing.
 *
 * There is deliberately no `window.ethereum` fallback. With several extensions installed
 * that global is whichever one injected last, so falling back to it is how a reader who
 * chose OKX ends up signing in MetaMask. An unresolvable rdns is the same failure and
 * throws for the same reason.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getInjectedProvider = (rdns: string | null = getActiveInjectedRdns()): any => {
    if (typeof window === 'undefined') throw { code: 'WINDOW_NOT_FOUND' }
    if (!rdns) throw { code: 'WALLET_NOT_FOUND', rdns }

    const provider = getEip6963Provider(rdns)
    if (!provider) throw { code: 'WALLET_NOT_FOUND', rdns }

    return provider
}

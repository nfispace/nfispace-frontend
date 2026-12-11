
/**
 * EIP-6963 provider discovery.
 *
 * Wallets announce themselves on `eip6963:announceProvider`, each carrying a stable
 * `rdns` (reverse-DNS id) alongside its provider object. Keying the registry by rdns is
 * what lets the rest of the app name a wallet -- "the one the reader logged in with" --
 * without holding on to a provider instance or guessing at `window.ethereum`, which
 * belongs to whichever extension won the race to inject it.
 */

const REGISTRY_KEY = '__eip6963Providers'
const DISCOVERY_BOOTSTRAPPED_KEY = '__eip6963DiscoveryBootstrapped'

interface EIP6963ProviderInfo {
    uuid: string
    name: string
    icon: string
    rdns: string
}

export interface EIP6963ProviderDetail {
    info: EIP6963ProviderInfo
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    provider: any
}

const getRegistry = (): Map<string, EIP6963ProviderDetail> => {
    if (typeof window === 'undefined') return new Map()

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any
    if (!w[REGISTRY_KEY]) w[REGISTRY_KEY] = new Map<string, EIP6963ProviderDetail>()
    return w[REGISTRY_KEY]
}

const loggedUuids = new Set<string>()

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const registerEip6963Provider = (detail: any): void => {
    const rdns = detail?.info?.rdns
    if (!rdns || !detail?.provider) return

    // Noted : the rdns strings this app maps to login types have to match what wallets
    // actually announce. Logging each one once makes them checkable in a real browser
    // instead of trusted from documentation.
    if (process.env.NODE_ENV !== 'production' && !loggedUuids.has(detail.info.uuid)) {
        loggedUuids.add(detail.info.uuid)
        // eslint-disable-next-line no-console
        console.debug('[eip6963] announced', detail.info.rdns, detail.info.name, detail.info.uuid)
    }

    // A wallet re-announces with a fresh provider object when the extension reloads;
    // overwriting means callers that re-resolve get the live one.
    getRegistry().set(rdns, detail)
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getEip6963Provider = (rdns: string): any => getRegistry().get(rdns)?.provider ?? null

export const getEip6963ProviderDetails = (): EIP6963ProviderDetail[] => Array.from(getRegistry().values())

/** Listen for announcements and ask for a fresh round. Returns the unsubscribe. */
export const startEip6963Discovery = (): (() => void) => {
    if (typeof window === 'undefined') return () => {}

    const onAnnounce = (event: Event) => registerEip6963Provider((event as CustomEvent)?.detail)
    window.addEventListener('eip6963:announceProvider', onAnnounce)
    window.dispatchEvent(new Event('eip6963:requestProvider'))

    return () => window.removeEventListener('eip6963:announceProvider', onAnnounce)
}

// Noted : wallets announce as soon as they inject, which can be before React mounts.
// This import-time listener catches that first round; the flag keeps it to one.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
if (typeof window !== 'undefined' && !(window as any)[DISCOVERY_BOOTSTRAPPED_KEY]) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ;(window as any)[DISCOVERY_BOOTSTRAPPED_KEY] = true
    startEip6963Discovery()
}

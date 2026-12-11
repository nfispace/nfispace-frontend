import { useEffect, useState } from 'react'

import { EIP6963ProviderDetail, getEip6963ProviderDetails, registerEip6963Provider } from '@helpers/eip6963-registry'

/**
 * Every wallet that has announced itself, sorted by name.
 *
 * Deliberately not filtered against a list of wallets this app knows by name: the rdns a
 * wallet ships is its to choose, and a hardcoded guess that misses turns a wallet the
 * reader has installed into one they cannot use. Whatever announces is offered.
 *
 * Held in React state so that a wallet announcing late -- extensions inject on their own
 * schedule, and re-announce with a fresh provider object when reloaded -- re-renders the
 * consumer. That is what lets the listener effect in AuthProvider bind to a wallet that
 * had not announced yet at mount, without polling or throwing.
 */
export const useInjectedWallets = (): EIP6963ProviderDetail[] => {
    const [wallets, setWallets] = useState<EIP6963ProviderDetail[]>([])

    useEffect(() => {
        const sync = () =>
            setWallets(getEip6963ProviderDetails().sort((a, b) => a.info.name.localeCompare(b.info.name)))

        sync()

        const onAnnounce = (event: Event) => {
            registerEip6963Provider((event as CustomEvent)?.detail)
            sync()
        }

        window.addEventListener('eip6963:announceProvider', onAnnounce)
        window.dispatchEvent(new Event('eip6963:requestProvider'))

        return () => window.removeEventListener('eip6963:announceProvider', onAnnounce)
    }, [])

    return wallets
}


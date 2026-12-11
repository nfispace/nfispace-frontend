import dynamic from 'next/dynamic'

import useConsent from '@hooks/useConsent'

const TosModal = dynamic(() => import('./TosModal'), { ssr: false })
const PrivacyPolicyModal = dynamic(() => import('./PrivacyPolicyModal'), { ssr: false })

const TosAndPrivacyNoticeModal = () => {
    const { pending, proposal, acceptPending } = useConsent()

    const handleSubmitConsent = async () => {
        try {
            await acceptPending()
        } catch (error) {
            // The modal stays up, so the reader can submit again.
            console.error('[consent] submit failed', error)
        }
    }

    if (!proposal) return null

    return (
        <>
            {pending === 'TOS' && <TosModal data={proposal} onSubmit={handleSubmitConsent} />}
            {pending === 'PRIVACY' && <PrivacyPolicyModal data={proposal} onSubmit={handleSubmitConsent} />}
        </>
    )
}

export default TosAndPrivacyNoticeModal

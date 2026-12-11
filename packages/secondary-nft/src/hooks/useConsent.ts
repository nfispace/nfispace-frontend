import useTranslation from 'next-translate/useTranslation'
import { useSelector } from 'react-redux'

import { appSelectorAuthenicationData } from '@redux/slice/auth/authenicationDataSlice'
import { env } from '@lib/env'

import { useAcceptConsentApi } from './swr-api/useAcceptConsentApi'
import { useConsentProposal } from './swr-api/useGetConsentApi'
import { useConsentStatus } from './swr-api/useGetConsentStatusApi'

type TPendingConsent = 'TOS' | 'PRIVACY' | null

/**
 * The consent the logged-in wallet still has to give, terms of service first, then the privacy
 * notice, with the proposal text to show and a way to accept it.
 */
const useConsent = () => {
    const { lang } = useTranslation()
    const { isLoggedIn, loginType, walletAddress } = useSelector(appSelectorAuthenicationData)
    const walletType = loginType?.toLowerCase()

    const tos = useConsentStatus(isLoggedIn ? { proposalId: env.TOS_PROPOSAL_ID, walletType, walletAddress } : null)
    // The privacy notice is only asked about once the terms are settled: accepted, or unavailable.
    const isTosSettled = !!tos.data?.is_accept || !!tos.error
    const privacy = useConsentStatus(
        isLoggedIn && isTosSettled ? { proposalId: env.PRIVACY_POLICY_PROPOSAL_ID, walletType, walletAddress } : null
    )

    const pending: TPendingConsent =
        tos.data && !tos.data.is_accept ? 'TOS' : privacy.data && !privacy.data.is_accept ? 'PRIVACY' : null
    const pendingStatus = pending === 'TOS' ? tos : privacy
    const pendingProposalId =
        pending === 'TOS' ? env.TOS_PROPOSAL_ID : pending === 'PRIVACY' ? env.PRIVACY_POLICY_PROPOSAL_ID : null

    const { data: proposal } = useConsentProposal(pendingProposalId, lang?.toUpperCase() || 'EN')
    const { acceptConsentTrigger } = useAcceptConsentApi()

    /** Accepts the pending proposal, then re-reads its status so the next one (if any) comes up. */
    const acceptPending = async () => {
        if (!pendingProposalId) return
        await acceptConsentTrigger({ walletType, data: { is_accept: true, proposal_id: pendingProposalId } })
        await pendingStatus.mutate()
    }

    return { pending, proposal, acceptPending }
}

export default useConsent

import useSWR from 'swr'

import { ConsentApiAPIGetProposalInfoByIdResponse } from '@services/secondary/data-contracts'
import { api } from '@lib/api'

/** A consent proposal's content in the given language. Pass a null id to wait. */
export const useConsentProposal = (proposalId: string | null, language: string) =>
    useSWR(proposalId ? ([`/consent/proposal/${proposalId}`, language] as const) : null, ([path, lang]) =>
        api.get<ConsentApiAPIGetProposalInfoByIdResponse>(path, { auth: false, headers: { language: lang } })
    )

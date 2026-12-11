import { GetStaticPropsResult } from 'next'
import useTranslation from 'next-translate/useTranslation'
import { useEffect } from 'react'

import Layout from '@components/Layout'
import ProposalTemplate, { IConsentProposal } from '@components/proposal/ProposalTemplate'
import SectionHead from '@components/section/SectionHead'
import { api } from '@lib/api'

declare global {
    interface Window {
        cwcCookieBanner?: {
            setLang: (lang: string) => void
        }
    }
}

export interface IPolicyPageProps {
    consent: IConsentProposal | null
}

interface IPolicyPageViewProps extends IPolicyPageProps {
    titleKey: string
}

/** Terms, privacy notice and cookies policy share one layout; only the proposal differs. */
export const PolicyPage = ({ consent, titleKey }: IPolicyPageViewProps) => {
    const { t, lang } = useTranslation()

    useEffect(() => {
        window.cwcCookieBanner?.setLang(lang)
    }, [lang])

    return (
        <>
            <SectionHead title={`${t(titleKey)} | NFISpace`} />
            <Layout>
                <ProposalTemplate
                    consent={consent}
                    wordings={{ title: t(titleKey), lastUpdated: t('secondary:COMMON_LAST_UPDATED') }}
                />
            </Layout>
        </>
    )
}

const REVALIDATE_SECONDS = 60 * 60
const RETRY_SECONDS = 60

/**
 * Rendered at build time and refreshed hourly (ISR). If the backend is unreachable, the page
 * still builds without content and retries after a minute.
 */
export const getPolicyStaticProps = async (
    proposalId: string | undefined
): Promise<GetStaticPropsResult<IPolicyPageProps>> => {
    if (!proposalId) return { props: { consent: null }, revalidate: RETRY_SECONDS }

    try {
        const consent = await api.get<IConsentProposal>(`/consent/proposal/${proposalId}`, {
            auth: false,
            headers: { language: 'EN' }
        })
        return { props: { consent: consent ?? null }, revalidate: REVALIDATE_SECONDS }
    } catch {
        return { props: { consent: null }, revalidate: RETRY_SECONDS }
    }
}

import { GetStaticProps } from 'next'

import { getPolicyStaticProps, IPolicyPageProps, PolicyPage } from '@components/proposal/PolicyPage'
import { env } from '@lib/env'

const CookiesPolicyPage = ({ consent }: IPolicyPageProps) => <PolicyPage consent={consent} titleKey='secondary:FOOTER_COOKIES_POLICY' />

export const getStaticProps: GetStaticProps<IPolicyPageProps> = () =>
    getPolicyStaticProps(env.COOKIES_POLICY_PROPOSAL_ID)

export default CookiesPolicyPage

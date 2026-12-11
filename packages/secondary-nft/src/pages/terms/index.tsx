import { GetStaticProps } from 'next'

import { getPolicyStaticProps, IPolicyPageProps, PolicyPage } from '@components/proposal/PolicyPage'
import { env } from '@lib/env'

const TermsOfServicePage = ({ consent }: IPolicyPageProps) => <PolicyPage consent={consent} titleKey='secondary:FOOTER_TOS' />

export const getStaticProps: GetStaticProps<IPolicyPageProps> = () =>
    getPolicyStaticProps(env.TOS_PROPOSAL_ID)

export default TermsOfServicePage

import { GetStaticProps } from 'next'

import { getPolicyStaticProps, IPolicyPageProps, PolicyPage } from '@components/proposal/PolicyPage'
import { env } from '@lib/env'

const PrivacyNoticePage = ({ consent }: IPolicyPageProps) => <PolicyPage consent={consent} titleKey='secondary:FOOTER_PRIVACY' />

export const getStaticProps: GetStaticProps<IPolicyPageProps> = () =>
    getPolicyStaticProps(env.PRIVACY_POLICY_PROPOSAL_ID)

export default PrivacyNoticePage

import dynamic from 'next/dynamic'

import { hideText } from '@utils/text'
import { env } from '@lib/env'

const ExternalLinkIcon = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ExternalLinkIcon/ExternalLinkIcon'),
    { ssr: false }
)

/** Shortened tx hash linking to the block explorer. */
const TransactionLink = ({ txHash }: { txHash?: string }) => (
    <a
        className='text-colors-text-brand desktop:typo-body3-med flex gap-1'
        href={txHash ? `${env.EXPLORER_URL}/tx/${txHash}` : `#`}
        target='_blank'
    >
        {hideText(txHash)} <ExternalLinkIcon color='var(--colors-text-brand)' size={16} />
    </a>
)

export default TransactionLink

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { ReactNode } from 'react'

import { env } from '@lib/env'

const ExternalLinkIcon = dynamic(
    () => import('@marketplace/secondary-nft-uikit/src/components/atoms/Icons/ExternalLinkIcon/ExternalLinkIcon'),
    { ssr: false }
)

interface ITxHashLinkProps {
    txHash: string
    /** Shortened hash text shown in the link */
    children: ReactNode
}

/** Block-explorer link for a transaction, used in the success modals. */
const TxHashLink = ({ txHash, children }: ITxHashLinkProps) => (
    <Link
        className='text-colors-text-brand desktop:typo-body3-med flex gap-1'
        href={`${env.EXPLORER_URL}/tx/${txHash}`}
        target='_blank'
    >
        {children} <ExternalLinkIcon color='var(--colors-text-brand)' size={16} />
    </Link>
)

export default TxHashLink

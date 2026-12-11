import dayjs from 'dayjs'
import parse from 'html-react-parser'

import { sanitizeHtml } from '@marketplace/secondary-nft-uikit/src/helpers/sanitizeHtml'

export interface IConsentProposal {
    content: string
    id: string
    language: string
    name: string
    type: string
    updated_at: string
    version: string
}

interface IProposalTemplateProps {
    consent: IConsentProposal | null
    wordings: {
        title: string
        lastUpdated: string
    }
}

const ProposalTemplate = ({ consent, wordings }: IProposalTemplateProps) => (
    <div className='mobile:px-2 tablet:px-6 w-full px-20'>
        <div className='gap-spacing-5xl flex h-full w-full flex-col items-center justify-center'>
            <div className='border-colors-border-primary flex h-[114px] w-full flex-col items-start justify-start border-b-[1px]'>
                <h1 className='typo-h1-semi text-colors-text-primary'>{wordings.title}</h1>
                {consent && (
                    <h2 className='typo-h4-reg text-colors-text-tertiary'>
                        {wordings.lastUpdated} {dayjs(consent.updated_at).format('DD MMM YYYY')}
                    </h2>
                )}
            </div>
            {consent && (
                <div className='text-colors-text-primary consent-proposal flex h-full w-full items-center justify-center'>
                    {parse(sanitizeHtml(consent.content))}
                </div>
            )}
        </div>
    </div>
)

export default ProposalTemplate

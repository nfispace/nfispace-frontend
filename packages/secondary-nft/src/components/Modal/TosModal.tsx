import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import { ConsentApiAPIGetProposalInfoByIdResponse } from '@services/secondary/data-contracts'
const TosAndPrivacyNoticeModal = dynamic(
    () =>
        import(
            '@marketplace/secondary-nft-uikit/src/components/organisms/ConsentModal/TosAndPrivacyNoticeModal/TosAndPrivacyNoticeModal'
        ),
    {
        ssr: false
    }
)

interface TosModal {
    data: ConsentApiAPIGetProposalInfoByIdResponse
    onSubmit: () => Promise<void>
}

dayjs.extend(utc)

const TosModal = (props: TosModal) => {
    const { t } = useTranslation()

    return (
        <TosAndPrivacyNoticeModal
            detail={props?.data?.content}
            key={props?.data?.id}
            latestDateEdit={dayjs.utc(props?.data?.updated_at)?.format('DD MMM YYYY')}
            onClickSubmit={props?.onSubmit}
            visible
            wordings={{
                title: t('secondary:TERM_OF_SERVICE_MODAL_WORDINGS_TITLE'),
                latestDateEdit: t('secondary:COMMON_LAST_UPDATED'),
                submitButton: t('secondary:TERM_OF_SERVICE_MODAL_WORDINGS_SUBMIT_BUTTON'),
                checkboxText: t('secondary:TERM_OF_SERVICE_MODAL_WORDINGS_CHECKBOX_TEXT')
            }}
            wrapperClassName={'px-5'}
        />
    )
}

export default TosModal

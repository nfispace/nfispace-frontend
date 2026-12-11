import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'
const TosAndPrivacyNoticeModal = dynamic(
    () =>
        import(
            '@marketplace/secondary-nft-uikit/src/components/organisms/ConsentModal/TosAndPrivacyNoticeModal/TosAndPrivacyNoticeModal'
        ),
    {
        ssr: false
    }
)

import { ConsentApiAPIGetProposalInfoByIdResponse } from '@services/secondary/data-contracts'

interface IPrivacyPolicyModalProps {
    data: ConsentApiAPIGetProposalInfoByIdResponse
    onSubmit: () => Promise<void>
}

dayjs.extend(utc)

const PrivacyPolicyModal = (props: IPrivacyPolicyModalProps) => {
    const { t } = useTranslation()
    return (
        <TosAndPrivacyNoticeModal
            detail={props?.data?.content}
            key={props?.data?.id}
            latestDateEdit={dayjs.utc(props?.data?.updated_at)?.format('DD MMM YYYY')}
            onClickSubmit={props?.onSubmit}
            visible
            wordings={{
                title: t('secondary:PRIVACY_NOTICE_MODAL_WORDINGS_TITLE'),
                latestDateEdit: t('secondary:COMMON_LAST_UPDATED'),
                submitButton: t('secondary:PRIVACY_NOTICE_MODAL_WORDINGS_SUBMIT_BUTTON'),
                checkboxText: t('secondary:PRIVACY_NOTICE_MODAL_WORDINGS_CHECKBOX_TEXT')
            }}
            wrapperClassName={'px-5'}
        />
    )
}

export default PrivacyPolicyModal

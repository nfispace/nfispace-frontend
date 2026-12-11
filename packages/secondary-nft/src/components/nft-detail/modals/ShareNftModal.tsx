import useTranslation from 'next-translate/useTranslation'
import dynamic from 'next/dynamic'

import useAddToast from '@hooks/useAddToast'

const ShareModal = dynamic(() => import('@marketplace/secondary-nft-uikit/src/components/organisms/ShareModal/ShareModal'), {
    ssr: false
})

interface IShareNftModalProps {
    visible: boolean
    onClose: () => void
}

const ShareNftModal = ({ visible, onClose }: IShareNftModalProps) => {
    const { t } = useTranslation()
    const addToast = useAddToast()

    return (
        <ShareModal
            onClose={onClose}
            onCopy={() => {
                addToast({
                    context: `${t('secondary:COMMON_COPIED')} ${window.location.origin + location.pathname}`,
                    type: 'success'
                })
                onClose()
            }}
            text={`${typeof window !== 'undefined' && window.location.origin + location.pathname}`}
            title={t('secondary:COMMON_SHARE')}
            visible={visible}
            wordings={{
                buttonText: t('secondary:COMMON_COPY')
            }}
        />
    )
}

export default ShareNftModal

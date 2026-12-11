import useTranslation from 'next-translate/useTranslation'

import ErrorScreen from '@components/error/ErrorScreen'

const ServerErrorPage = () => {
    const { t } = useTranslation()

    return (
        <ErrorScreen
            code={500}
            message={t('secondary:ERROR_PAGE_SERVER_MESSAGE')}
            title={t('secondary:ERROR_PAGE_SERVER_TITLE')}
        />
    )
}

export default ServerErrorPage

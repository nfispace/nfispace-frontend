import useTranslation from 'next-translate/useTranslation'

import ErrorScreen from '@components/error/ErrorScreen'

const NotFoundPage = () => {
    const { t } = useTranslation()

    return (
        <ErrorScreen
            code={404}
            message={t('secondary:ERROR_PAGE_NOT_FOUND_MESSAGE')}
            title={t('secondary:ERROR_PAGE_NOT_FOUND_TITLE')}
        />
    )
}

export default NotFoundPage

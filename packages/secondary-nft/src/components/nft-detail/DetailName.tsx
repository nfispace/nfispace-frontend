import useTranslation from 'next-translate/useTranslation'

interface IDetailNameProps {
    name: string
}

const DetailName = (props: IDetailNameProps) => {
    const { name } = props
    const { t } = useTranslation()

    const formattedName = name?.toLowerCase()

    if (formattedName === 'token id') {
        return (
            <div className='typo-body3-reg text-colors-text-secondary w-1/2 truncate text-left'>
                {t('secondary:COMMON_TOKEN_ID')}
            </div>
        )
    }

    return <div className='typo-body3-reg text-colors-text-secondary w-1/2 truncate text-left'>{name}</div>
}

export default DetailName

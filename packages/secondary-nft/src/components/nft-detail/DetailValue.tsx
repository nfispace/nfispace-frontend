import Link from 'next/link'

import { env } from '@lib/env'

interface IDetailValueProps {
    name: string
    value: string | number
    address: string
}

const DetailValue = (props: IDetailValueProps) => {
    const { name, value, address } = props

    const formattedName = name?.toLowerCase()

    if (formattedName === 'token id') {
        return (
            <div className={`typo-body3-reg  text-colors-text-brand w-1/2 break-words text-left`}>
                <Link
                    aria-label={'contract address ' + value}
                    href={`${env.EXPLORER_URL}/token/${address}/instance/${value}`}
                    target='_blank'
                >
                    <p className='text-wrap'>{value}</p>
                </Link>
            </div>
        )
    }

    if (formattedName === 'token standard') {
        return (
            <div className={`typo-body3-reg text-colors-text-primary w-1/2 break-words text-left`}>
                <>{value === 'kap721' ? 'ERC-721' : 'ERC-1155'}</>
            </div>
        )
    }

    if (formattedName === 'contract address') {
        return (
            <div className={`typo-body3-reg  text-colors-text-brand w-1/2 break-words text-left`}>
                <Link
                    aria-label={'contract address ' + value}
                    href={`${env.EXPLORER_URL}/address/${value}`}
                    target='_blank'
                >
                    <p className='text-wrap'>{value}</p>
                </Link>
            </div>
        )
    }

    if (formattedName === 'royalty fee') {
        return (
            <div className={`typo-body3-reg text-colors-text-primary w-1/2 break-words text-left`}>
                <>{value}%</>
            </div>
        )
    }

    return (
        <div className={`typo-body3-reg text-colors-text-primary w-1/2 break-words text-left`}>
            <>{value}</>
        </div>
    )
}

export default DetailValue
